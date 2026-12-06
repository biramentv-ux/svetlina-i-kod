"""Read-only, bounded parsers for self-authored educational binary fixtures.

They intentionally recognize *subsets*, not full ELF/PE/WASM specifications.
No execution, network access, system changes or privileged operations.
"""
from collections import Counter
import hashlib
import math
import struct
import zlib

class FormatError(ValueError):
    """Invalid or unsupported toy binary data."""


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def elf_header(data: bytes) -> dict:
    """Parse only the 16-byte ELF identification plus basic mandatory header bytes."""
    if len(data) < 16 or data[:4] != b"\x7fELF":
        raise FormatError("Missing or truncated ELF identification")
    cls = data[4]
    endian = data[5]
    if cls not in (1, 2) or endian not in (1, 2) or data[6] != 1:
        raise FormatError("Invalid ELF class, endian or version")
    expected = 52 if cls == 1 else 64
    if len(data) < expected:
        raise FormatError("ELF header truncated")
    return {"format": "ELF", "bits": 32 if cls == 1 else 64,
            "endian": "little" if endian == 1 else "big"}


def pe_header(data: bytes) -> dict:
    """Validate DOS e_lfanew and a minimal NT/COFF header, without executing it."""
    if len(data) < 64 or data[:2] != b"MZ":
        raise FormatError("Missing/truncated DOS MZ header")
    pe_offset = struct.unpack_from("<I", data, 0x3c)[0]
    if pe_offset < 64 or pe_offset > len(data) - 24:
        raise FormatError("NT header offset out of range")
    if data[pe_offset:pe_offset+4] != b"PE\x00\x00":
        raise FormatError("Missing PE signature")
    machine, sections = struct.unpack_from("<HH", data, pe_offset+4)
    optional_header_size = struct.unpack_from("<H", data, pe_offset+20)[0]
    if pe_offset + 24 + optional_header_size + sections*40 > len(data):
        raise FormatError("COFF section table truncated")
    return {"format": "PE", "machine": machine, "sections": sections,
            "optional_header_size": optional_header_size, "nt_offset": pe_offset}


def uleb32(data: bytes, offset: int) -> tuple[int, int]:
    """Decode bounded unsigned LEB128 with explicit 32-bit overflow detection."""
    if type(offset) is not int or offset < 0 or offset > len(data):
        raise FormatError("Invalid byte offset")
    value = 0
    for i in range(5):
        if offset+i >= len(data):
            raise FormatError("Truncated ULEB128")
        byte = data[offset+i]
        if i == 4 and byte > 0x0f:
            raise FormatError("ULEB128 overflows u32")
        value |= (byte & 0x7f) << (7*i)
        if not (byte & 0x80):
            return value, offset+i+1
    raise FormatError("ULEB128 exceeds five bytes")


def wasm_sections(data: bytes) -> list[tuple[int,int]]:
    """Inspect section id/size in a WebAssembly binary, no bytecode execution."""
    if len(data) < 8 or data[:4] != b"\x00asm" or data[4:8] != b"\x01\x00\x00\x00":
        raise FormatError("Unsupported or truncated WASM binary header")
    sections = []
    pos = 8
    seen = set()
    # Core specification order is not strictly numerical (data count precedes code).
    order = {1:1,2:2,3:3,4:4,5:5,13:6,6:7,7:8,8:9,9:10,12:11,10:12,11:13}
    last_noncustom = 0
    while pos < len(data):
        sid = data[pos]
        pos += 1
        if sid > 13:
            raise FormatError("Section id outside educational subset")
        length, pos = uleb32(data, pos)
        if length > len(data)-pos:
            raise FormatError("Section extends past end of file")
        if sid:
            if sid in seen or order[sid] < last_noncustom:
                raise FormatError("Duplicate or out-of-order core section")
            seen.add(sid)
            last_noncustom=order[sid]
        sections.append((sid,length))
        pos+=length
    return sections


def encode_dyrx(records: list[bytes]) -> bytes:
    """Encode a *custom, invented* binary format, version 1, with CRC32."""
    if len(records) > 64:
        raise FormatError("Too many records")
    blob = bytearray(b"DYRX")
    blob.extend(struct.pack("<BH",1,len(records)))
    for value in records:
        if not isinstance(value,bytes) or len(value) > 4096:
            raise FormatError("Record must be bytes of up to 4096 bytes")
        blob.extend(struct.pack("<H",len(value)))
        blob.extend(value)
    blob.extend(struct.pack("<I",zlib.crc32(blob)&0xffffffff))
    return bytes(blob)


def decode_dyrx(data: bytes) -> list[bytes]:
    """Independently bounds-check every length before allocation or slicing."""
    if len(data) < 11 or data[:4] != b"DYRX":
        raise FormatError("Missing or truncated DYRX header")
    version, count = struct.unpack_from("<BH",data,4)
    if version != 1 or count > 64:
        raise FormatError("Unsupported version or count")
    items=[]
    pos=7
    end=len(data)-4
    for _ in range(count):
        if pos+2 > end:
            raise FormatError("Truncated record size")
        length=struct.unpack_from("<H",data,pos)[0]
        pos+=2
        if length > 4096 or length > end-pos:
            raise FormatError("Truncated or oversized record payload")
        items.append(data[pos:pos+length])
        pos+=length
    if pos != end:
        raise FormatError("Unexpected trailing bytes or record count")
    expected=struct.unpack_from("<I",data,end)[0]
    actual=zlib.crc32(data[:end])&0xffffffff
    if actual != expected:
        raise FormatError("Invalid CRC32")
    return items


def byte_entropy(data: bytes) -> float:
    """Shannon entropy of bytes. Not a malware detector or proof of packing."""
    if not data:
        return 0.0
    counts=Counter(data)
    total=len(data)
    return -sum((n/total)*math.log2(n/total) for n in counts.values())
