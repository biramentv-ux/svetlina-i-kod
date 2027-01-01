"""Deterministic checks for the toy replicated KV service."""
import unittest

from replicated_kv import Cluster, NotLeader, QuorumUnavailable, StaleTerm, demo


class ReplicatedKvTests(unittest.TestCase):
    def test_quorum_write_and_read(self):
        cluster = Cluster()
        result = cluster.put("k", "v1", "op-1")
        self.assertEqual(result["version"], 1)
        self.assertEqual(cluster.get("k")["value"], "v1")

    def test_write_fails_with_one_live_replica(self):
        cluster = Cluster()
        cluster.replicas[1].alive = False
        cluster.replicas[2].alive = False
        with self.assertRaises(QuorumUnavailable):
            cluster.put("k", "v1", "op-1")

    def test_follower_cannot_accept_writes(self):
        cluster = Cluster()
        with self.assertRaises(NotLeader):
            cluster.put("k", "v1", "op-1", node_id="n2")

    def test_duplicate_op_id_is_idempotent(self):
        cluster = Cluster()
        first = cluster.put("k", "v1", "op-1")
        second = cluster.put("k", "v1", "op-1")
        self.assertEqual(first["version"], second["version"])
        self.assertEqual(cluster.leader().lsn, 1)

    def test_stale_term_is_rejected(self):
        cluster = Cluster()
        cluster.elect("n2")
        with self.assertRaises(StaleTerm):
            cluster.put("k", "v1", "op-1", term=1, node_id="n2")

    def test_minority_partition_cannot_elect_or_write(self):
        cluster = Cluster()
        cluster.isolate({"n1"})
        with self.assertRaises(QuorumUnavailable):
            cluster.put("k", "v1", "op-1")
        with self.assertRaises(QuorumUnavailable):
            cluster.elect("n1")

    def test_majority_partition_can_commit(self):
        cluster = Cluster()
        cluster.isolate({"n2", "n3"})
        cluster.elect("n2")
        cluster.put("k", "v2", "op-2")
        self.assertEqual(cluster.get("k")["value"], "v2")

    def test_tombstone_blocks_stale_resurrection(self):
        cluster = Cluster()
        cluster.put("k", "v1", "op-1")
        cluster.delete("k", "op-2")
        stale = {"key": "k", "value": "old", "version": 1, "tombstone": False,
                 "client_op_id": "op-old", "lsn": 99, "term": 1}
        cluster.replicas[1]._apply(stale)
        self.assertIsNone(cluster.replicas[1].get("k"))
        self.assertIsNone(cluster.get("k"))

    def test_crash_restart_replays_log(self):
        cluster = Cluster()
        cluster.put("k", "v1", "op-1")
        follower = cluster.replicas[1]
        follower.store = {}
        follower.applied = {}
        follower.alive = False
        follower.restart_from_log()
        self.assertEqual(follower.get("k")["value"], "v1")

    def test_catch_up_is_idempotent_and_clears_lag(self):
        cluster = Cluster()
        cluster.replicas[2].alive = False
        cluster.put("a", "1", "op-1")
        cluster.put("b", "2", "op-2")
        self.assertEqual(cluster.lag("n3"), 2)
        self.assertEqual(cluster.catch_up("n3"), 2)
        self.assertEqual(cluster.catch_up("n3"), 0)
        self.assertEqual(cluster.lag("n3"), 0)
        self.assertEqual(cluster.replicas[2].get("b")["value"], "2")

    def test_session_min_lsn_blocks_stale_read_quorum(self):
        cluster = Cluster()
        cluster.put("k", "v1", "op-1")
        cluster.replicas[1].store = {}
        cluster.replicas[1].log = []
        cluster.replicas[2].store = {}
        cluster.replicas[2].log = []
        with self.assertRaises(QuorumUnavailable):
            cluster.get("k", min_lsn=1)

    def test_demo_reports_lag_recovery(self):
        result = demo()
        self.assertEqual(result["value"], "ready")
        self.assertGreater(result["lag_before_catch_up"], 0)
        self.assertEqual(result["lag_after"], 0)


if __name__ == "__main__":
    unittest.main()
