"""Toy replicated key-value store for the DYRAXIUM distributed systems course.

In-process replicas only. Crash/omission failure model. Not Raft, not production.
"""
from __future__ import annotations

from copy import deepcopy


class QuorumUnavailable(RuntimeError):
    pass


class NotLeader(RuntimeError):
    pass


class StaleTerm(RuntimeError):
    pass


class Replica:
    def __init__(self, node_id: str):
        self.node_id = node_id
        self.role = "follower"
        self.term = 0
        self.alive = True
        self.log: list[dict] = []
        self.store: dict[str, dict] = {}
        self.applied: dict[str, dict] = {}

    @property
    def lsn(self) -> int:
        return len(self.log)

    def persist_and_apply(self, entry: dict) -> dict:
        if not self.alive:
            raise RuntimeError("replica_down")
        if entry["client_op_id"] in self.applied:
            return deepcopy(self.applied[entry["client_op_id"]])
        self.log.append(deepcopy(entry))
        self._apply(entry)
        result = {"key": entry["key"], "value": self.store.get(entry["key"], {}).get("value"),
                  "version": self.store[entry["key"]]["version"], "lsn": self.lsn}
        self.applied[entry["client_op_id"]] = result
        return deepcopy(result)

    def _apply(self, entry: dict) -> None:
        current = self.store.get(entry["key"])
        if current and entry["version"] <= current["version"]:
            return
        self.store[entry["key"]] = {
            "value": None if entry.get("tombstone") else entry.get("value"),
            "version": entry["version"],
            "tombstone": bool(entry.get("tombstone")),
        }

    def get(self, key: str) -> dict | None:
        item = self.store.get(key)
        if not item or item["tombstone"]:
            return None
        return deepcopy(item)

    def restart_from_log(self) -> None:
        self.store = {}
        self.applied = {}
        for entry in self.log:
            self._apply(entry)
            self.applied[entry["client_op_id"]] = {
                "key": entry["key"],
                "value": self.store[entry["key"]]["value"],
                "version": self.store[entry["key"]]["version"],
                "lsn": entry["lsn"],
            }
        self.alive = True


class Cluster:
    def __init__(self, n: int = 3, w: int = 2, r: int = 2):
        if n < 1 or w < 1 or r < 1 or w > n or r > n:
            raise ValueError("invalid_quorum")
        self.n, self.w, self.r = n, w, r
        self.replicas = [Replica(f"n{i+1}") for i in range(n)]
        self.leader_id = "n1"
        self.replicas[0].role = "leader"
        self.term = 1
        self.replicas[0].term = 1
        self.versions: dict[str, int] = {}
        self.partition: set[str] | None = None

    def _visible(self) -> list[Replica]:
        nodes = [rep for rep in self.replicas if rep.alive]
        if self.partition is not None:
            nodes = [rep for rep in nodes if rep.node_id in self.partition]
        return nodes

    def leader(self) -> Replica:
        leader = next(rep for rep in self.replicas if rep.node_id == self.leader_id)
        if not leader.alive or (self.partition is not None and leader.node_id not in self.partition):
            raise QuorumUnavailable("leader_unreachable")
        return leader

    def isolate(self, reachable: set[str]) -> None:
        self.partition = set(reachable)

    def heal(self) -> None:
        self.partition = None

    def elect(self, candidate_id: str) -> int:
        visible = self._visible()
        if candidate_id not in {rep.node_id for rep in visible}:
            raise QuorumUnavailable("candidate_unreachable")
        if len(visible) < (self.n // 2) + 1:
            raise QuorumUnavailable("minority_cannot_elect")
        self.term += 1
        for rep in self.replicas:
            rep.role = "follower"
            if rep.alive:
                rep.term = self.term
        candidate = next(rep for rep in self.replicas if rep.node_id == candidate_id)
        candidate.role = "leader"
        self.leader_id = candidate_id
        return self.term

    def put(self, key: str, value: str, client_op_id: str, term: int | None = None, node_id: str | None = None) -> dict:
        return self._write(key, value, client_op_id, tombstone=False, term=term, node_id=node_id)

    def delete(self, key: str, client_op_id: str) -> dict:
        return self._write(key, None, client_op_id, tombstone=True)

    def _write(self, key: str, value: str | None, client_op_id: str, tombstone: bool,
               term: int | None = None, node_id: str | None = None) -> dict:
        target_id = node_id or self.leader_id
        target = next(rep for rep in self.replicas if rep.node_id == target_id)
        if target.role != "leader":
            raise NotLeader(target_id)
        if term is not None and term < target.term:
            raise StaleTerm(term)
        if client_op_id in target.applied:
            return deepcopy(target.applied[client_op_id])
        visible = [rep for rep in self._visible() if rep.alive]
        if target not in visible or len(visible) < self.w:
            raise QuorumUnavailable("write_quorum")
        version = self.versions.get(key, 0) + 1
        entry = {"key": key, "value": value, "version": version, "tombstone": tombstone,
                 "client_op_id": client_op_id, "lsn": target.lsn + 1, "term": target.term}
        acks = 0
        result = None
        for rep in visible:
            try:
                applied = rep.persist_and_apply(entry)
                acks += 1
                if rep.node_id == target.node_id:
                    result = applied
            except RuntimeError:
                continue
        if acks < self.w:
            raise QuorumUnavailable("write_quorum")
        self.versions[key] = version
        return result

    def get(self, key: str, min_lsn: int = 0) -> dict | None:
        visible = [rep for rep in self._visible() if rep.lsn >= min_lsn]
        if len(visible) < self.r:
            raise QuorumUnavailable("read_quorum")
        chosen = None
        for rep in visible[: self.r]:
            item = rep.store.get(key)
            if item and (chosen is None or item["version"] > chosen["version"]):
                chosen = item
        if not chosen or chosen["tombstone"]:
            return None
        return deepcopy(chosen)

    def catch_up(self, follower_id: str) -> int:
        leader = self.leader()
        follower = next(rep for rep in self.replicas if rep.node_id == follower_id)
        follower.alive = True
        applied = 0
        for entry in leader.log[follower.lsn :]:
            follower.persist_and_apply(entry)
            applied += 1
        follower.alive = True
        return applied

    def lag(self, follower_id: str) -> int:
        leader = next(rep for rep in self.replicas if rep.node_id == self.leader_id)
        follower = next(rep for rep in self.replicas if rep.node_id == follower_id)
        return leader.lsn - follower.lsn


def demo() -> dict:
    cluster = Cluster()
    cluster.put("course", "p2", "op-1")
    cluster.replicas[2].alive = False
    cluster.put("course", "ready", "op-2")
    lagging = cluster.lag("n3")
    cluster.catch_up("n3")
    return {"value": cluster.get("course")["value"], "lag_before_catch_up": lagging, "lag_after": cluster.lag("n3")}


if __name__ == "__main__":
    print(demo())
