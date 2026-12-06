"""Self-contained executable P1 reference checks. All data is synthetic."""
import math
import sqlite3
import unittest

from reference import (
    artifact_manifest, beat_ticks, brier_score, choose, confusion,
    create_event_db, create_fts_index, fcfs, fts_search,
    ingest_events, lineage_digest, midi_message, osc_address,
    page_faults, recall_at_k, reciprocal_rank, allowed_sources,
    rms, round_robin, sine_signal, temporal_split,
    topological_order, verify_artifact,
)


class DiscreteMathTests(unittest.TestCase):
    def test_combinations_match_oracle(self):
        for n in range(25):
            for k in range(n+1):
                self.assertEqual(choose(n,k),math.comb(n,k))
    def test_combinations_reject_invalid(self):
        for args in [(-1,0),(5,6),(4,-1),(True,1)]:
            with self.subTest(args=args), self.assertRaises(ValueError):
                choose(*args)
    def test_topological_order(self):
        path=topological_order(["a","b","c","d"],[("a","c"),("b","c"),("c","d")])
        self.assertLess(path.index("a"),path.index("c"))
        self.assertLess(path.index("b"),path.index("c"))
        self.assertLess(path.index("c"),path.index("d"))
    def test_topological_determinism(self):
        self.assertEqual(topological_order(["b","a","c"],[]),["a","b","c"])
        self.assertEqual(topological_order([],[]),[])
    def test_topological_cycle_rejected(self):
        with self.assertRaises(ValueError): topological_order(["a","b"],[("a","b"),("b","a")])
    def test_topological_unknown_vertex_rejected(self):
        with self.assertRaises(ValueError):topological_order(["a"],[("a","z")])


class OperatingSystemsTests(unittest.TestCase):
    def test_fcfs_accounts_for_cpu_idle(self):
        jobs=[{"id":"a","arrival":3,"burst":5},{"id":"b","arrival":4,"burst":2}]
        result=fcfs(jobs)
        self.assertEqual(result[0]["start"],3)
        self.assertEqual(result[1]["wait"],4)
        self.assertEqual(result[1]["finish"],10)
    def test_fcfs_empty(self):
        self.assertEqual(fcfs([]),[])
    def test_fcfs_rejects_bad_work(self):
        with self.assertRaises(ValueError):fcfs([{"id":"a","arrival":0,"burst":0}])
    def test_round_robin_arrivals(self):
        jobs=[{"id":"a","arrival":0,"burst":5},{"id":"b","arrival":1,"burst":2}]
        result=round_robin(jobs,2)
        self.assertEqual([x["finish"] for x in result],[7,4])
        self.assertEqual([x["response"] for x in result],[0,1])
        self.assertEqual([x["wait"] for x in result],[2,1])
    def test_round_robin_rejects_zero_quantum(self):
        with self.assertRaises(ValueError):round_robin([],0)
    def test_fifo_vs_lru(self):
        refs=[1,2,3,1,4,1]
        self.assertEqual(page_faults(refs,3,"FIFO"),5)
        self.assertEqual(page_faults(refs,3,"LRU"),4)
    def test_page_capacity_rejected(self):
        with self.assertRaises(ValueError):page_faults([1],0)


class CloudNativeTests(unittest.TestCase):
    def test_exact_sha_manifest(self):
        sha="a"*40;artifact=b"DYRAXIUM sample artifact"
        manifest=artifact_manifest(sha,artifact)
        self.assertTrue(verify_artifact(manifest,artifact))
        self.assertFalse(verify_artifact(manifest,artifact+b"\x00"))
    def test_commit_sha_format(self):
        for sha in ["main","a"*39,"z"*40,""]:
            with self.assertRaises(ValueError):artifact_manifest(sha,b"test")


class MachineLearningTests(unittest.TestCase):
    def test_confusion_counts(self):
        m=confusion([1,0,1,0],[1,1,0,0])
        self.assertEqual(tuple(m[k] for k in ("tp","fp","fn","tn")),(1,1,1,1))
        self.assertAlmostEqual(m["f1"],0.5)
    def test_confusion_zero_division(self):
        m=confusion([0,0],[0,0])
        self.assertEqual((m["precision"],m["recall"],m["f1"]),(0,0,0))
    def test_confusion_rejects_bad_labels(self):
        with self.assertRaises(ValueError):confusion([],[])
        with self.assertRaises(ValueError):confusion([2],[1])
    def test_brier_score(self):
        self.assertAlmostEqual(brier_score([0,1],[0.2,0.8]),0.04)
    def test_brier_rejects_probability_outside_range(self):
        with self.assertRaises(ValueError):brier_score([1],[1.2])
    def test_temporal_split(self):
        rows=[{"ts":"2026-01-01T10:00:00Z"},{"ts":"2026-02-01T10:00:00Z"},{"ts":"2026-03-01T10:00:00Z"}]
        train,val,test=temporal_split(rows,"2026-02-01T00:00:00Z","2026-03-01T00:00:00Z")
        self.assertEqual((len(train),len(val),len(test)),(1,1,1))
    def test_temporal_rejects_non_utc(self):
        with self.assertRaises(ValueError):
            temporal_split([{"ts":"2026-01-01"}],"2026-02-01T00:00:00Z","2026-03-01T00:00:00Z")


class RAGEvaluationTests(unittest.TestCase):
    def test_recall_at_k(self):
        self.assertAlmostEqual(recall_at_k(["d3","d1","d2"],{"d1","d2"},2),0.5)
    def test_rank_reciprocal(self):
        self.assertAlmostEqual(reciprocal_rank(["x","a","b"],{"a"}),0.5)
        self.assertEqual(reciprocal_rank(["x"],{"a"}),0)
    def test_recall_rejects_empty_ground_truth(self):
        with self.assertRaises(ValueError):recall_at_k(["d1"],set(),1)
    def test_permission_filter(self):
        self.assertEqual(allowed_sources(["public","secret","public2"],{"public","public2"}),["public","public2"])
    def test_sqlite_fts_local_retrieval(self):
        try:
            db=create_fts_index({"d1":"алгоритми графи и дървета",
                                 "d2":"синтез на аудио в WebAudio",
                                 "d3":"графи и BFS за маршрути"})
        except sqlite3.OperationalError as exc:
            self.skipTest("SQLite FTS5 not installed: "+str(exc))
        with db:
            self.assertEqual(set(fts_search(db,"графи",5)),{"d1","d3"})
            self.assertEqual(fts_search(db,"",5),[])
        db.close()
    def test_fts_query_metadata_not_code(self):
        try:db=create_fts_index({"d1":"intro to RAG"})
        except sqlite3.OperationalError as exc:self.skipTest(str(exc))
        with db:
            self.assertEqual(fts_search(db,"no-such-value",3),[])
        db.close()


class DataEngineeringTests(unittest.TestCase):
    def setUp(self):
        self.db=create_event_db()
        self.valid=[{"id":"e1","course_id":"p1","ts":"2026-01-01T00:00:00Z","kind":"started"},
                    {"id":"e2","course_id":"p1","ts":"2026-01-01T00:01:00Z","kind":"completed"}]
    def tearDown(self):
        self.db.close()
    def test_idempotent_ingestion(self):
        self.assertEqual(ingest_events(self.db,self.valid),2)
        self.assertEqual(ingest_events(self.db,self.valid),0)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM events").fetchone()[0],2)
    def test_conflicting_event_id_rollback(self):
        ingest_events(self.db,self.valid)
        with self.assertRaises(ValueError):
            ingest_events(self.db,[{"id":"e3","course_id":"p1","ts":"2026-01-01T00:02:00Z","kind":"started"},
                {"id":"e1","course_id":"other","ts":"2026-01-01T00:00:00Z","kind":"started"}])
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM events").fetchone()[0],2)
    def test_invalid_kind_rollback(self):
        with self.assertRaises(ValueError):
            ingest_events(self.db,[self.valid[0],{"id":"x","course_id":"p1","ts":"2026-01-01T00:00:00Z","kind":"deleted"}])
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM events").fetchone()[0],0)
    def test_lineage_hash_stable(self):
        a=lineage_digest([{"b":2,"a":1}])
        b=lineage_digest([{"a":1,"b":2}])
        self.assertEqual(a,b)
        self.assertNotEqual(a,lineage_digest([{"a":1,"b":3}]))
    def test_unicode_input(self):
        row={"id":"бг-1","course_id":"математика","ts":"2026-01-01T00:00:00Z","kind":"started"}
        self.assertEqual(ingest_events(self.db,[row]),1)


class CreativeCodingTests(unittest.TestCase):
    def test_audio_amplitude_and_rms(self):
        signal=sine_signal(440,48000,48000,.1)
        self.assertEqual(len(signal),48000)
        self.assertLessEqual(max(abs(x) for x in signal),.1000001)
        self.assertAlmostEqual(rms(signal),.1/math.sqrt(2),places=3)
    def test_audio_nyquist_and_safety(self):
        with self.assertRaises(ValueError):sine_signal(24000,48000,100,.1)
        with self.assertRaises(ValueError):sine_signal(440,48000,100,1.2)
    def test_midi_note_on_and_zero_velocity(self):
        self.assertEqual(midi_message(0x90,60,100)["type"],"note-on")
        self.assertEqual(midi_message(0x90,60,0)["type"],"note-off")
        self.assertEqual(midi_message(0xB1,7,64)["channel"],2)
    def test_midi_refuses_system_messages(self):
        with self.assertRaises(ValueError):midi_message(0xF0,60,0)
        with self.assertRaises(ValueError):midi_message(0x90,128,100)
    def test_osc_allowlisted_paths(self):
        self.assertTrue(osc_address("/dyraxium/visual/brightness"))
        self.assertFalse(osc_address("/other/secret"))
        self.assertFalse(osc_address("/dyraxium/../../admin"))
    def test_clock_ticks(self):
        ticks=beat_ticks(120,10)
        self.assertEqual(len(ticks),240)
        self.assertAlmostEqual(ticks[1]-ticks[0],60/(120*24))
        self.assertLess(ticks[-1],5)
    def test_clock_refuses_invalid_tempo(self):
        with self.assertRaises(ValueError):beat_ticks(0,10)


if __name__=="__main__":
    unittest.main()
