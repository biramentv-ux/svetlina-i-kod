"""Defensive unit tests. Every test uses synthetic bytes or literal loopback."""
import hashlib
import struct
import unittest

from safe_lab import (
    InputError, LocalScope, ScopeError, WindowLimiter, allowed_resource,
    alerts_for_auth_denials, audit_cookie, audit_http_headers, count_status_codes,
    read_pcap, redact_log, safe_csv_cell, safe_fixture_path,
    sha256_manifest, validate_inventory, verify_manifest,
)


def sample_inventory():
    return [{"id":"lab-01","owner":"student","criticality":"low","exposed":False}]


def pcap_fixture(frames=(b"abcd",)):
    header=struct.pack("<IHHIIII",0xa1b2c3d4,2,4,0,0,65535,1)
    records=b""
    for i,frame in enumerate(frames):
        records+=struct.pack("<IIII",1700000000+i,12345,len(frame),len(frame))+frame
    return header+records


class ScopeTests(unittest.TestCase):
    def setUp(self):
        self.scope=LocalScope("127.0.0.1",frozenset({8765,8766}))

    def test_allowed_local_endpoint(self):
        self.assertTrue(self.scope.require("127.0.0.1",8765))

    def test_local_url_valid(self):
        self.assertEqual(self.scope.validate_url("http://127.0.0.1:8765/health"),
                         "http://127.0.0.1:8765/health")

    def test_denies_external_hostname(self):
        with self.assertRaises(ScopeError):self.scope.require("example.com",8765)

    def test_denies_public_ip(self):
        with self.assertRaises(ScopeError):LocalScope("8.8.8.8",frozenset({53}))

    def test_denies_private_non_loopback(self):
        with self.assertRaises(ScopeError):LocalScope("192.168.1.1",frozenset({80}))

    def test_denies_disallowed_port(self):
        with self.assertRaises(ScopeError):self.scope.require("127.0.0.1",8767)

    def test_rejects_empty_permitlist(self):
        with self.assertRaises(ScopeError):LocalScope("127.0.0.1",frozenset())

    def test_denies_dns_alias_even_if_local(self):
        with self.assertRaises(ScopeError):self.scope.validate_url("http://localhost:8765/")

    def test_denies_outbound_https(self):
        with self.assertRaises(ScopeError):self.scope.validate_url("https://127.0.0.1:8765/")

    def test_denies_userinfo(self):
        with self.assertRaises(ScopeError):self.scope.validate_url("http://x:y@127.0.0.1:8765/")

    def test_denies_url_fragment(self):
        with self.assertRaises(ScopeError):self.scope.validate_url("http://127.0.0.1:8765/a#frag")

    def test_denies_bad_port(self):
        with self.assertRaises(ScopeError):self.scope.validate_url("http://127.0.0.1:BAD/")

    def test_ipv6_scope(self):
        scope=LocalScope("::1",frozenset({8080}))
        self.assertTrue(scope.require("::1",8080))

    def test_denies_bool_port(self):
        with self.assertRaises(ScopeError):self.scope.require("127.0.0.1",True)


class AuthorizationTests(unittest.TestCase):
    def setUp(self):
        self.private={"owner":"studentA","visibility":"private"}
        self.public={"owner":"studentA","visibility":"public"}

    def test_owner_can_read(self):
        self.assertTrue(allowed_resource("studentA",self.private,"read"))

    def test_owner_can_write(self):
        self.assertTrue(allowed_resource("studentA",self.private,"write"))

    def test_other_user_denied(self):
        self.assertFalse(allowed_resource("studentB",self.private,"read"))

    def test_anonymous_denied(self):
        self.assertFalse(allowed_resource(None,self.private,"read"))

    def test_public_read_allowed(self):
        self.assertTrue(allowed_resource(None,self.public,"read"))

    def test_public_write_denied(self):
        self.assertFalse(allowed_resource("studentB",self.public,"write"))

    def test_unknown_action_denied(self):
        self.assertFalse(allowed_resource("studentA",self.private,"delete"))

    def test_role_name_admin_no_implicit_bypass(self):
        self.assertFalse(allowed_resource("admin",self.private,"read"))


class CookieTests(unittest.TestCase):
    def test_secure_cookie(self):
        self.assertEqual(audit_cookie("sid=demo; Secure; HttpOnly; SameSite=Lax"),[])

    def test_missing_httponly(self):
        self.assertIn("missing_httponly",audit_cookie("sid=demo; Secure; SameSite=Lax"))

    def test_missing_secure_https(self):
        self.assertIn("missing_secure",audit_cookie("sid=demo; HttpOnly; SameSite=Lax"))

    def test_no_secure_required_for_http_lab(self):
        self.assertNotIn("missing_secure",audit_cookie("sid=demo; HttpOnly; SameSite=Lax",https=False))

    def test_same_site_none_requires_secure(self):
        self.assertIn("none_requires_secure",audit_cookie("sid=demo; HttpOnly; SameSite=None",https=False))

    def test_same_site_missing(self):
        self.assertIn("missing_or_invalid_samesite",audit_cookie("sid=demo; Secure; HttpOnly"))

    def test_header_injection_rejected(self):
        self.assertEqual(audit_cookie("sid=demo\nOther: x"),["invalid_cookie"])


class HeaderTests(unittest.TestCase):
    def setUp(self):
        self.valid={"Content-Security-Policy":"default-src 'self'","X-Content-Type-Options":"nosniff",
                    "Referrer-Policy":"same-origin","Cache-Control":"no-store"}

    def test_minimal_http(self):
        self.assertEqual(audit_http_headers(self.valid),[])

    def test_https_requires_hsts(self):
        self.assertIn("missing_hsts",audit_http_headers(self.valid,https=True))

    def test_https_with_hsts(self):
        h=self.valid|{"Strict-Transport-Security":"max-age=31536000"}
        self.assertEqual(audit_http_headers(h,https=True),[])

    def test_nosniff_correctness(self):
        h=self.valid|{"X-Content-Type-Options":"other"}
        self.assertIn("missing_nosniff",audit_http_headers(h))

    def test_missing_csp(self):
        h={k:v for k,v in self.valid.items() if k!="Content-Security-Policy"}
        self.assertIn("missing_content-security-policy",audit_http_headers(h))

    def test_rejects_not_a_mapping(self):
        with self.assertRaises(InputError):audit_http_headers(None)


class RedactionTests(unittest.TestCase):
    def test_authorization_header(self):
        text="Authorization: Bearer DEMO_TEST\nGET /health"
        cleaned=redact_log(text)
        self.assertNotIn("DEMO_TEST",cleaned)
        self.assertIn("[REDACTED]",cleaned)

    def test_cookie_header(self):
        self.assertNotIn("sid=123",redact_log("Cookie: sid=123; q=1"))

    def test_query_token(self):
        self.assertNotIn("ABC123",redact_log("path=/health token=ABC123"))

    def test_email(self):
        self.assertNotIn("user@example.com",redact_log("email user@example.com"))

    def test_unrelated_text_retained(self):
        self.assertEqual(redact_log("status=200 request_id=42"),"status=200 request_id=42")

    def test_log_budget(self):
        with self.assertRaises(InputError):redact_log("a"*200001)


class InventoryTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(validate_inventory(sample_inventory()),sample_inventory())

    def test_duplicate_id(self):
        rows=sample_inventory()*2
        with self.assertRaises(InputError):validate_inventory(rows)

    def test_missing_owner(self):
        rows=sample_inventory();rows[0].pop("owner")
        with self.assertRaises(InputError):validate_inventory(rows)

    def test_bad_criticality(self):
        rows=sample_inventory();rows[0]["criticality"]="critical"
        with self.assertRaises(InputError):validate_inventory(rows)

    def test_exposed_requires_bool(self):
        rows=sample_inventory();rows[0]["exposed"]="false"
        with self.assertRaises(InputError):validate_inventory(rows)

    def test_unknown_field(self):
        rows=sample_inventory();rows[0]["secret"]="TEST"
        with self.assertRaises(InputError):validate_inventory(rows)

    def test_invalid_slug(self):
        rows=sample_inventory();rows[0]["id"]="../etc/passwd"
        with self.assertRaises(InputError):validate_inventory(rows)

    def test_too_many_rows(self):
        with self.assertRaises(InputError):validate_inventory([{}]*1001)


class ExportAndPathTests(unittest.TestCase):
    def test_simple_csv(self):
        self.assertEqual(safe_csv_cell("hello"),"hello")

    def test_excel_formula_blocked(self):
        self.assertTrue(safe_csv_cell("=SUM(1,2)").startswith("'"))

    def test_dde_like_plus_blocked(self):
        self.assertTrue(safe_csv_cell("+cmd").startswith("'"))

    def test_at_prefix_blocked(self):
        self.assertTrue(safe_csv_cell("@user").startswith("'"))

    def test_good_relative_path(self):
        self.assertEqual(safe_fixture_path("fixtures/a.txt"),"fixtures/a.txt")

    def test_traversal(self):
        with self.assertRaises(InputError):safe_fixture_path("../secrets")

    def test_encoded_traversal(self):
        with self.assertRaises(InputError):safe_fixture_path("%2e%2e/secrets")

    def test_double_encoded_traversal(self):
        with self.assertRaises(InputError):safe_fixture_path("%252e%252e/secret")

    def test_absolute(self):
        with self.assertRaises(InputError):safe_fixture_path("/etc/passwd")

    def test_windows_drive(self):
        with self.assertRaises(InputError):safe_fixture_path("C:\\secrets")

    def test_empty_component(self):
        with self.assertRaises(InputError):safe_fixture_path("fixtures//bad")

    def test_null_byte(self):
        with self.assertRaises(InputError):safe_fixture_path("sample\x00.txt")


class RateLimitTests(unittest.TestCase):
    def setUp(self):
        self.limiter=WindowLimiter(3,60)

    def test_first_three(self):
        self.assertTrue(all(self.limiter.allow("a",i) for i in range(3)))

    def test_fourth_denied(self):
        for i in range(3):self.limiter.allow("a",i)
        self.assertFalse(self.limiter.allow("a",3))

    def test_reopens_after_window(self):
        for i in range(3):self.limiter.allow("a",i)
        self.assertTrue(self.limiter.allow("a",62))

    def test_isolated_actor(self):
        for i in range(3):self.limiter.allow("a",i)
        self.assertTrue(self.limiter.allow("b",3))

    def test_invalid_actor(self):
        with self.assertRaises(InputError):self.limiter.allow("",0)

    def test_invalid_clock(self):
        with self.assertRaises(InputError):self.limiter.allow("a",float("nan"))

    def test_invalid_limit(self):
        with self.assertRaises(InputError):WindowLimiter(0,60)


class ManifestTests(unittest.TestCase):
    def test_sha(self):
        result=sha256_manifest({"fixture/a":b"abc"})
        self.assertEqual(result["fixture/a"],hashlib.sha256(b"abc").hexdigest())

    def test_valid_manifest(self):
        blobs={"fixture/a":b"abc"}
        self.assertTrue(verify_manifest(blobs,sha256_manifest(blobs)))

    def test_tampering(self):
        old=sha256_manifest({"fixture/a":b"abc"})
        self.assertFalse(verify_manifest({"fixture/a":b"abd"},old))

    def test_bad_file_path(self):
        with self.assertRaises(InputError):sha256_manifest({"../secret":b"abc"})

    def test_oversized_blob(self):
        with self.assertRaises(InputError):sha256_manifest({"fixture/a":b"x"*1000001})


class DetectionTests(unittest.TestCase):
    def test_three_denials_alert(self):
        rows=[{"type":"AUTH_DENY","actor":"demo","time":t} for t in (0,10,20)]
        self.assertEqual(len(alerts_for_auth_denials(rows)),1)

    def test_two_denials_no_alert(self):
        rows=[{"type":"AUTH_DENY","actor":"demo","time":t} for t in (0,10)]
        self.assertEqual(alerts_for_auth_denials(rows),[])

    def test_denials_too_far_apart(self):
        rows=[{"type":"AUTH_DENY","actor":"demo","time":t} for t in (0,100,200)]
        self.assertEqual(alerts_for_auth_denials(rows),[])

    def test_independent_actors(self):
        rows=[{"type":"AUTH_DENY","actor":("a" if i%2 else "b"),"time":i} for i in range(4)]
        self.assertEqual(alerts_for_auth_denials(rows),[])

    def test_non_denial_ignored(self):
        self.assertEqual(alerts_for_auth_denials([{"type":"AUTH_OK","actor":"a","time":0}]),[])

    def test_invalid_time(self):
        with self.assertRaises(InputError):
            alerts_for_auth_denials([{"type":"AUTH_DENY","actor":"a","time":"bad"}])


class PcapTests(unittest.TestCase):
    def test_empty_capture(self):
        self.assertEqual(read_pcap(pcap_fixture(())),[])

    def test_one_frame(self):
        self.assertEqual(read_pcap(pcap_fixture((b"abc",)))[0]["included_length"],3)

    def test_two_frames(self):
        self.assertEqual(len(read_pcap(pcap_fixture((b"a",b"bc")))),2)

    def test_truncated_header(self):
        with self.assertRaises(InputError):read_pcap(pcap_fixture()[:5])

    def test_wrong_magic(self):
        with self.assertRaises(InputError):read_pcap(b"BAD!"+pcap_fixture()[4:])

    def test_truncated_payload(self):
        with self.assertRaises(InputError):read_pcap(pcap_fixture()[:-1])

    def test_too_many_records(self):
        with self.assertRaises(InputError):read_pcap(pcap_fixture((b"a",b"b")),max_packets=1)

    def test_too_large_frame(self):
        with self.assertRaises(InputError):read_pcap(pcap_fixture((b"x"*100,)),max_frame=32)


class StatusTests(unittest.TestCase):
    def test_counts(self):
        self.assertEqual(count_status_codes([200,201,404,500]),{"2xx":2,"3xx":0,"4xx":1,"5xx":1,"other":0})

    def test_empty(self):
        self.assertEqual(sum(count_status_codes([]).values()),0)

    def test_invalid(self):
        with self.assertRaises(InputError):count_status_codes([999])

    def test_reject_bools(self):
        with self.assertRaises(InputError):count_status_codes([True])


if __name__=="__main__":
    unittest.main()
