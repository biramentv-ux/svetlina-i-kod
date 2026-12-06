"""Reference algorithms for the seven DYRAXIUM P1 courses.

No network use, real user records, kernel modification, cloud resources, or
paid APIs. The functions are teaching examples, not production components.
"""
from collections import deque
from hashlib import sha256
from heapq import heappop, heappush
from math import comb, log, pi, sin, sqrt
from typing import Iterable
import json
import re
import sqlite3


def choose(n: int, k: int) -> int:
    """Safe nonnegative integer combinations with a testable closed-form oracle."""
    if type(n) is not int or type(k) is not int or n < 0 or k < 0 or k > n:
        raise ValueError("Invalid n or k")
    k = min(k, n-k)
    result = 1
    for i in range(1, k+1):
        result = result * (n-k+i) // i
    return result


def topological_order(nodes: Iterable[str], edges: Iterable[tuple[str,str]]) -> list[str]:
    """Kahn + heap tie-break; reject cycles and unknown nodes."""
    nodes = set(nodes)
    graph = {node:set() for node in nodes}
    indegree = {node:0 for node in nodes}
    for a,b in edges:
        if a not in nodes or b not in nodes:
            raise ValueError("Unknown dependency")
        if b not in graph[a]:
            graph[a].add(b)
            indegree[b] += 1
    ready=[]
    for node,deg in indegree.items():
        if deg == 0:heappush(ready,node)
    out=[]
    while ready:
        node=heappop(ready)
        out.append(node)
        for neighbor in graph[node]:
            indegree[neighbor]-=1
            if indegree[neighbor]==0:heappush(ready,neighbor)
    if len(out)!=len(nodes):
        raise ValueError("Cyclic dependencies")
    return out


def fcfs(tasks: list[dict]) -> list[dict]:
    """Nonpreemptive FCFS schedule, including CPU idle periods."""
    if any(type(t.get("burst")) is not int or t["burst"] <= 0 or
           type(t.get("arrival")) is not int or t["arrival"] < 0 for t in tasks):
        raise ValueError("Invalid task")
    ids=[t["id"] for t in tasks]
    if len(ids)!=len(set(ids)):
        raise ValueError("Duplicate task id")
    time=0
    results=[]
    for t in sorted(tasks,key=lambda x:(x["arrival"],x["id"])):
        start=max(time,t["arrival"])
        end=start+t["burst"]
        results.append({"id":t["id"],"start":start,"finish":end,
                        "wait":start-t["arrival"],"turnaround":end-t["arrival"]})
        time=end
    return results


def round_robin(tasks: list[dict], quantum: int) -> list[dict]:
    """Arrival-aware Round Robin; deterministic input ordering and response time."""
    if type(quantum) is not int or quantum<=0:raise ValueError("Invalid quantum")
    if any(type(t.get("burst")) is not int or t["burst"] <= 0 or
           type(t.get("arrival")) is not int or t["arrival"]<0 for t in tasks):
        raise ValueError("Invalid task")
    if len({t["id"] for t in tasks}) != len(tasks):raise ValueError("Duplicate ids")
    ordered=sorted(tasks,key=lambda t:(t["arrival"],t["id"]))
    remaining={t["id"]:t["burst"] for t in ordered}
    first={};finished={};queue=deque();idx=0;time=0
    while len(finished)<len(ordered):
        if not queue and idx<len(ordered) and time<ordered[idx]["arrival"]:
            time=ordered[idx]["arrival"]
        while idx<len(ordered) and ordered[idx]["arrival"]<=time:
            queue.append(ordered[idx]);idx+=1
        if not queue: continue
        task=queue.popleft()
        key=task["id"]
        first.setdefault(key,time)
        step=min(quantum,remaining[key])
        time+=step;remaining[key]-=step
        while idx<len(ordered) and ordered[idx]["arrival"]<=time:
            queue.append(ordered[idx]);idx+=1
        if remaining[key]>0:queue.append(task)
        else:finished[key]=time
    return [{"id":t["id"],"response":first[t["id"]]-t["arrival"],
             "finish":finished[t["id"]],
             "wait":finished[t["id"]]-t["arrival"]-t["burst"],
             "turnaround":finished[t["id"]]-t["arrival"]}
             for t in ordered]


def page_faults(references: Iterable[int], capacity: int, policy="FIFO") -> int:
    """Count toy page faults for FIFO and exact LRU policies."""
    if type(capacity) is not int or capacity <= 0:raise ValueError("Invalid capacity")
    if policy not in ("FIFO","LRU"):raise ValueError("Unknown policy")
    frames=[];faults=0
    for page in references:
        if page in frames:
            if policy=="LRU":
                frames.remove(page);frames.append(page)
            continue
        faults+=1
        if len(frames)>=capacity:frames.pop(0)
        frames.append(page)
    return faults


def artifact_manifest(commit_sha: str, payload: bytes) -> dict:
    if not re.fullmatch(r"[a-fA-F0-9]{40}",commit_sha):
        raise ValueError("Use exact 40-character commit sha")
    return {"commit":commit_sha.lower(),"sha256":sha256(payload).hexdigest(),
            "bytes":len(payload)}


def verify_artifact(manifest: dict, payload: bytes) -> bool:
    return (manifest.get("sha256")==sha256(payload).hexdigest() and
            manifest.get("bytes")==len(payload))


def confusion(real: list[int], predicted: list[int]) -> dict:
    if len(real)!=len(predicted) or not real or any(x not in (0,1) for x in real+predicted):
        raise ValueError("Binary labels required")
    tp=sum(a==1 and b==1 for a,b in zip(real,predicted))
    fp=sum(a==0 and b==1 for a,b in zip(real,predicted))
    fn=sum(a==1 and b==0 for a,b in zip(real,predicted))
    tn=sum(a==0 and b==0 for a,b in zip(real,predicted))
    precision=tp/(tp+fp) if tp+fp else 0
    recall=tp/(tp+fn) if tp+fn else 0
    f1=2*precision*recall/(precision+recall) if precision+recall else 0
    return {"tp":tp,"fp":fp,"fn":fn,"tn":tn,"precision":precision,
            "recall":recall,"f1":f1}


def brier_score(actual: list[int], probabilities: list[float]) -> float:
    if len(actual)!=len(probabilities) or not actual:raise ValueError("Length mismatch")
    if any(y not in (0,1) for y in actual) or any(not 0<=p<=1 for p in probabilities):
        raise ValueError("Invalid probability")
    return sum((p-y)**2 for p,y in zip(probabilities,actual))/len(actual)


def temporal_split(rows: list[dict], validation_from: str,
                   test_from: str) -> tuple[list, list, list]:
    """For ISO8601 UTC strings; no entity/group guarantees implied."""
    if not validation_from<test_from:raise ValueError("Invalid boundaries")
    train=[];validation=[];test=[]
    for row in rows:
        t=row.get("ts")
        if not isinstance(t,str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z",t):
            raise ValueError("Expected fixed UTC timestamp")
        (train if t<validation_from else validation if t<test_from else test).append(row)
    return train,validation,test


def recall_at_k(ranked: list[str], relevant: set[str], k: int) -> float:
    if not relevant or type(k) is not int or k<=0:raise ValueError("Invalid ranking")
    return len(set(ranked[:k])&relevant)/len(relevant)


def reciprocal_rank(ranked: list[str], relevant: set[str]) -> float:
    if not relevant:raise ValueError("No relevant docs")
    for pos,source_id in enumerate(ranked,1):
        if source_id in relevant:return 1/pos
    return 0.0


def allowed_sources(ranked: list[str], granted: set[str]) -> list[str]:
    """Always enforce ACL before putting snippets into LLM context."""
    return [s for s in ranked if s in granted]


def create_fts_index(documents: dict[str,str]) -> sqlite3.Connection:
    """Local SQLite FTS5 toy search index; caller closes connection."""
    conn=sqlite3.connect(":memory:")
    try:
        conn.execute("CREATE VIRTUAL TABLE docs USING fts5(source_id UNINDEXED, body)")
        conn.executemany("INSERT INTO docs(source_id,body) VALUES(?,?)",documents.items())
    except sqlite3.Error:
        conn.close()
        raise
    return conn


def fts_search(conn: sqlite3.Connection, query: str, k=5) -> list[str]:
    terms=re.findall(r"\w+",query,flags=re.UNICODE)
    if not terms:return []
    if not 1<=k<=100:raise ValueError("Invalid k")
    # Quote terms so a query cannot change FTS syntax; no external fetch.
    safe=" OR ".join('"'+term.replace('"','')+'"' for term in terms)
    rows=conn.execute("SELECT source_id FROM docs WHERE docs MATCH ? ORDER BY rank LIMIT ?",(safe,k))
    return [r[0] for r in rows]


def create_event_db() -> sqlite3.Connection:
    conn=sqlite3.connect(":memory:")
    conn.execute("CREATE TABLE events (id TEXT PRIMARY KEY, course_id TEXT NOT NULL, ts TEXT NOT NULL, kind TEXT NOT NULL)")
    return conn


def ingest_events(conn: sqlite3.Connection, events: list[dict]) -> int:
    """Idempotent local sink. Conflicting duplicate IDs fail the batch."""
    inserted=0
    with conn:
        for e in events:
            if not isinstance(e.get("id"),str) or not e["id"] or not isinstance(e.get("course_id"),str) or not e["course_id"]:
                raise ValueError("Invalid identifiers")
            if e.get("kind") not in ("started","completed"):
                raise ValueError("Invalid kind")
            if not isinstance(e.get("ts"),str) or not e["ts"].endswith("Z"):
                raise ValueError("Invalid UTC timestamp")
            payload=(e["course_id"],e["ts"],e["kind"])
            old=conn.execute("SELECT course_id,ts,kind FROM events WHERE id=?",(e["id"],)).fetchone()
            if old is not None:
                if old!=payload:raise ValueError("Conflicting event id")
                continue
            conn.execute("INSERT INTO events VALUES(?,?,?,?)",(e["id"],*payload))
            inserted+=1
    return inserted


def lineage_digest(records: list[dict]) -> str:
    payload=json.dumps(records,ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()
    return sha256(payload).hexdigest()


def sine_signal(frequency: float,rate: int,samples: int,amplitude:float=0.1) -> list[float]:
    if not 0<frequency<rate/2 or samples<0 or samples>1_000_000 or rate<=0 or not 0<=amplitude<=1:
        raise ValueError("Unsafe or invalid audio parameters")
    return [amplitude*sin(2*pi*frequency*n/rate) for n in range(samples)]


def rms(samples: list[float]) -> float:
    return sqrt(sum(x*x for x in samples)/len(samples)) if samples else 0.0


def midi_message(status: int, note: int, velocity: int) -> dict:
    if any(type(x) is not int or not 0<=x<=255 for x in (status,note,velocity)):
        raise ValueError("Invalid byte")
    if not 0<=note<=127 or not 0<=velocity<=127:
        raise ValueError("MIDI data bytes must be <=127")
    kind=status&0xF0
    if kind not in (0x80,0x90,0xB0):raise ValueError("Only safe three-byte channel messages")
    msg="note-off" if kind==0x80 or (kind==0x90 and velocity==0) else "note-on" if kind==0x90 else "control-change"
    return {"type":msg,"channel":(status&0x0F)+1,"data1":note,"data2":velocity}


def osc_address(address: str) -> bool:
    return isinstance(address,str) and bool(re.fullmatch(r"/dyraxium(?:/[a-zA-Z0-9_-]+)+",address))


def beat_ticks(bpm: float,beats: int,ppqn:int=24) -> list[float]:
    if not 20<=bpm<=300 or type(beats) is not int or not 0<=beats<=1000 or ppqn!=24:
        raise ValueError("Invalid musical timing")
    interval=60/(bpm*ppqn)
    return [i*interval for i in range(beats*ppqn)]
