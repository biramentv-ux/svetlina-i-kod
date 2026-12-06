"""Live integration tests for an **owned process bound only to 127.0.0.1**."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from safe_lab import LocalScope, ScopeError


class SafeLabHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path!="/health":
            self.send_response(404)
            self.send_header("Cache-Control","no-store")
            self.end_headers()
            return
        body=json.dumps({"status":"ok","service":"DYRAXIUM_LOCAL_FIXTURE"}).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type","application/json")
        self.send_header("Content-Length",str(len(body)))
        self.send_header("Cache-Control","no-store")
        self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("Content-Security-Policy","default-src 'none'")
        self.send_header("Referrer-Policy","no-referrer")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        self.send_response(405)
        self.send_header("Allow","GET")
        self.end_headers()

    def log_message(self,fmt,*args):
        # No client addresses or authentication data are written to test output.
        return


class OwnedLoopbackIntegration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server=ThreadingHTTPServer(("127.0.0.1",0),SafeLabHandler)
        cls.thread=threading.Thread(target=cls.server.serve_forever,daemon=True)
        cls.thread.start()
        cls.host,cls.port=cls.server.server_address
        cls.scope=LocalScope(cls.host,frozenset({cls.port}))
        cls.url="http://127.0.0.1:"+str(cls.port)

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=3)

    def test_is_bound_only_to_ipv4_loopback(self):
        self.assertEqual(self.host,"127.0.0.1")
        self.assertGreater(self.port,0)

    def test_health_returns_expected_fixture(self):
        url=self.scope.validate_url(self.url+"/health")
        with urlopen(url,timeout=3) as response:
            self.assertEqual(response.status,200)
            body=json.loads(response.read())
            self.assertEqual(body["service"],"DYRAXIUM_LOCAL_FIXTURE")

    def test_health_has_protective_headers(self):
        url=self.scope.validate_url(self.url+"/health")
        with urlopen(url,timeout=3) as response:
            self.assertEqual(response.headers.get("Cache-Control"),"no-store")
            self.assertEqual(response.headers.get("X-Content-Type-Options"),"nosniff")

    def test_missing_resource_404(self):
        url=self.scope.validate_url(self.url+"/not-found")
        with self.assertRaises(HTTPError) as ctx:urlopen(url,timeout=3)
        self.assertEqual(ctx.exception.code,404)

    def test_post_disallowed(self):
        url=self.scope.validate_url(self.url+"/health")
        req=Request(url,data=b"dummy",method="POST")
        with self.assertRaises(HTTPError) as ctx:urlopen(req,timeout=3)
        self.assertEqual(ctx.exception.code,405)

    def test_scope_refuses_other_host_before_request(self):
        with self.assertRaises(ScopeError):
            self.scope.validate_url("http://example.com:"+str(self.port)+"/health")


if __name__=="__main__":
    unittest.main()
