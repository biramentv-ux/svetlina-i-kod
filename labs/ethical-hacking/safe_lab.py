"""Safe, dependency-free reference laboratory for DYRAXIUM cybersecurity.

Every network call in the companion tests is bound to 127.0.0.1. All other
functions operate on synthetic in-memory data. This is a *teaching subset*:
it is not a scanner, TLS verifier, production identity service or SIEM.
"""
from __future__ import annotations

from collections import Counter
from dataclasses import dataclass, field
import csv
import hashlib
import ipaddress
import math
from pathlib import PurePosixPath
import re
import struct
from typing import Any
from urllib.parse import urlsplit, unquote


class ScopeError(ValueError):
    """An operation exceeds the explicit local training scope."""


class InputError(ValueError):
    """An input is malformed, oversized or does not meet the safe schema."""


@dataclass(frozen=True)
class LocalScope:
    """Explicit network permitlist. DNS hostnames intentionally rejected."""
    host: str
    ports: frozenset[int]

    def __post_init__(self):
        if self.host not in ("127.0.0.1", "::1"):
            raise ScopeError("Only literal loopback addresses can be allowed")
        if not self.ports or any(type(p) is not int or p < 1 or p > 65535 for p in self.ports):
            raise ScopeError("Specify a nonempty explicit set of valid local ports")

    def require(self, host: str, port: int) -> bool:
        if host != self.host or type(port) is not int or port not in self.ports:
            raise ScopeError("Target not in explicitly approved local scope")
        return True

    def validate_url(self, url: str) -> str:
        if not isinstance(url,str) or len(url)>1024:
            raise ScopeError("Invalid URL length")
        try:
            u=urlsplit(url)
            port=u.port
        except ValueError as exc:
            raise ScopeError("Malformed URL") from exc
        if u.scheme != "http" or u.username is not None or u.password is not None or u.fragment:
            raise ScopeError("Only plain loopback HTTP URLs without userinfo or fragments are allowed")
        self.require(u.hostname or "",port)
        if not u.path.startswith("/") or "\\" in u.path:
            raise ScopeError("Expected an absolute local HTTP path")
        return url


def allowed_resource(actor: str | None, resource: dict[str,Any], action: str) -> bool:
    """Object-level authorization, deny by default, no implicit admin override."""
    if action not in ("read","write") or not isinstance(resource,dict):
        return False
    if action=="read" and resource.get("visibility")=="public":
        return True
    owner=resource.get("owner")
    if not isinstance(actor,str) or not actor or actor!=owner:
        return False
    return True


def audit_cookie(cookie: str, https: bool=True) -> list[str]:
    """Detect missing cookie policy flags. This does not validate all cookies."""
    if not isinstance(cookie,str) or "\n" in cookie or "\r" in cookie:
        return ["invalid_cookie"]
    parts=[part.strip().lower() for part in cookie.split(";")]
    if not parts or "=" not in parts[0]:
        return ["invalid_cookie"]
    errors=[]
    if not any(x=="httponly" for x in parts):
        errors.append("missing_httponly")
    if https and not any(x=="secure" for x in parts):
        errors.append("missing_secure")
    same_site=next((x.split("=",1)[1] for x in parts if x.startswith("samesite=")),"")
    if same_site not in ("lax","strict","none"):
        errors.append("missing_or_invalid_samesite")
    if same_site=="none" and "secure" not in parts:
        errors.append("none_requires_secure")
    return errors


def audit_http_headers(headers: dict[str,str], https: bool=False) -> list[str]:
    """A policy review for a toy HTML response, not a vulnerability scanner."""
    if not isinstance(headers,dict):
        raise InputError("Expected header mapping")
    lower={k.lower():v for k,v in headers.items() if isinstance(k,str) and isinstance(v,str)}
    required=("content-security-policy","x-content-type-options","referrer-policy","cache-control")
    missing=["missing_"+name for name in required if not lower.get(name)]
    if lower.get("x-content-type-options","").strip().lower()!="nosniff":
        missing.append("missing_nosniff")
    if https and not lower.get("strict-transport-security"):
        missing.append("missing_hsts")
    return sorted(set(missing))


def redact_log(text: str) -> str:
    """Remove synthetic credentials and identifying email-like strings."""
    if not isinstance(text,str) or len(text)>200_000:
        raise InputError("Invalid log input")
    text=re.sub(r"(?im)^(authorization|cookie|set-cookie|x-api-key)\s*:\s*[^\r\n]*",
                lambda m:m.group(1)+": [REDACTED]",text)
    text=re.sub(r"(?i)\b(token|api_key|password|session)\s*=\s*[^&\s;,]+",
                lambda m:m.group(1)+"=[REDACTED]",text)
    return re.sub(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b",
                  "[EMAIL_REDACTED]",text)


def validate_inventory(items: list[dict[str,Any]]) -> list[dict[str,Any]]:
    """Validate a small fictitious service inventory before reporting it."""
    if not isinstance(items,list) or len(items)>1000:
        raise InputError("Inventory size not permitted")
    seen=set()
    cleaned=[]
    for item in items:
        if not isinstance(item,dict) or set(item)!={"id","owner","criticality","exposed"}:
            raise InputError("Invalid inventory fields")
        key=item["id"]
        owner=item["owner"]
        criticality=item["criticality"]
        exposed=item["exposed"]
        if (not isinstance(key,str) or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{1,39}",key)
            or key in seen or not isinstance(owner,str) or not (1<=len(owner)<=80)
            or criticality not in ("low","medium","high") or type(exposed) is not bool):
            raise InputError("Invalid or duplicate inventory item")
        seen.add(key)
        cleaned.append(item.copy())
    return cleaned


def safe_csv_cell(value: Any) -> str:
    """Defuse spreadsheet formulas in human-readable exported fields."""
    s=str(value)
    if s and s[0] in "=+-@\t\r\n":
        return "'"+s
    return s


def safe_fixture_path(name: str) -> str:
    """No filesystem operation: validate a relative POSIX-style fixture name."""
    if not isinstance(name,str) or not name or len(name)>240 or "\x00" in name:
        raise InputError("Invalid fixture path")
    decoded=unquote(name)
    if "%" in decoded or "\\" in decoded or ":" in decoded or decoded.startswith("/"):
        raise InputError("Potential path ambiguity")
    parts=decoded.split("/")
    if any(part in ("",".","..") for part in parts):
        raise InputError("Path traversal or ambiguous component")
    return str(PurePosixPath(*parts))


@dataclass
class WindowLimiter:
    max_attempts: int
    window_seconds: int
    _attempts: dict[str,list[float]] = field(default_factory=dict)

    def __post_init__(self):
        if type(self.max_attempts) is not int or not (1<=self.max_attempts<=1000):
            raise InputError("Invalid attempt limit")
        if type(self.window_seconds) is not int or not (1<=self.window_seconds<=86_400):
            raise InputError("Invalid window")

    def allow(self,actor:str, now:float) -> bool:
        if not isinstance(actor,str) or not actor or len(actor)>80:
            raise InputError("Invalid actor")
        if not isinstance(now,(int,float)) or not math.isfinite(now):
            raise InputError("Invalid clock")
        hits=self._attempts.setdefault(actor,[])
        hits[:]=[t for t in hits if now-self.window_seconds<t<=now]
        if len(hits)>=self.max_attempts:
            return False
        hits.append(float(now))
        return True


def sha256_manifest(blobs: dict[str,bytes]) -> dict[str,str]:
    if not isinstance(blobs,dict) or len(blobs)>1000:
        raise InputError("Invalid manifest size")
    result={}
    for name,value in blobs.items():
        name=safe_fixture_path(name)
        if not isinstance(value,bytes) or len(value)>1_000_000:
            raise InputError("Invalid fixture bytes")
        result[name]=hashlib.sha256(value).hexdigest()
    return result


def verify_manifest(blobs: dict[str,bytes],expected:dict[str,str]) -> bool:
    return sha256_manifest(blobs)==expected


def alerts_for_auth_denials(events:list[dict[str,Any]], threshold:int=3, window:int=60) -> list[dict[str,Any]]:
    """Return coarse synthetic alerts, never store source identifiers."""
    if type(threshold) is not int or threshold<2 or type(window) is not int or window<1:
        raise InputError("Invalid detection parameters")
    if not isinstance(events,list) or len(events)>10000:
        raise InputError("Invalid event collection")
    by_actor={}
    for event in events:
        if not isinstance(event,dict) or event.get("type")!="AUTH_DENY":
            continue
        actor=event.get("actor")
        time=event.get("time")
        if not isinstance(actor,str) or len(actor)>80 or not isinstance(time,(int,float)) or not math.isfinite(time):
            raise InputError("Invalid event fields")
        by_actor.setdefault(actor,[]).append(float(time))
    result=[]
    for times in by_actor.values():
        times.sort()
        for i in range(len(times)):
            if i>=threshold-1 and times[i]-times[i-threshold+1] <= window:
                result.append({"rule":"LAB-AUTH-01","window_end":times[i],"count":threshold})
                break
    return result


def read_pcap(data:bytes, max_packets:int=20, max_frame:int=2048) -> list[dict[str,int]]:
    """Bounded *classic little-endian* PCAP reader. No packet decoding/network."""
    if not isinstance(data,bytes) or len(data)>200_000:
        raise InputError("Invalid PCAP size")
    if len(data)<24 or data[:4]!=bytes.fromhex("d4c3b2a1"):
        raise InputError("Unsupported PCAP magic or truncated header")
    _,major,minor,_,_,snaplen,linktype=struct.unpack_from("<IHHIIII",data,0)
    if (major,minor)!=(2,4) or not 1<=snaplen<=65535 or linktype!=1:
        raise InputError("Unsupported PCAP structure")
    out=[];pos=24
    while pos<len(data):
        if len(out)>=max_packets or pos+16>len(data):
            raise InputError("Too many packets or truncated record header")
        sec,micro,inc,orig=struct.unpack_from("<IIII",data,pos)
        pos+=16
        if inc>orig or inc>snaplen or inc>max_frame or inc>len(data)-pos or micro>=1_000_000:
            raise InputError("Invalid PCAP record bounds or timestamp")
        out.append({"timestamp_seconds":sec,"timestamp_microseconds":micro,
                    "included_length":inc,"original_length":orig})
        pos+=inc
    return out


def count_status_codes(codes:list[int]) -> dict[str,int]:
    result={"2xx":0,"3xx":0,"4xx":0,"5xx":0,"other":0}
    if not isinstance(codes,list) or len(codes)>10000:
        raise InputError("Invalid status list")
    for code in codes:
        if type(code) is not int or not 100<=code<=599:
            raise InputError("Invalid HTTP status")
        key=str(code//100)+"xx" if code//100 in (2,3,4,5) else "other"
        result[key]+=1
    return result
