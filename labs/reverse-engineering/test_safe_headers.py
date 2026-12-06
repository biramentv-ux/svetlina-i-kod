"""Regression checks for safe educational binary-header readers and custom fixtures."""
import hashlib
import math
import struct
import unittest
import zlib

from safe_headers import (
    FormatError, byte_entropy, decode_dyrx, elf_header, encode_dyrx,
    pe_header, sha256, uleb32, wasm_sections,
)


def fake_elf(bits=64, endian="little"):
    data = bytearray(64 if bits == 64 else 52)
    data[:4] = b"\x7fELF"
    data[4] = 2 if bits == 64 else 1
    data[5] = 1 if endian == "little" else 2
    data[6] = 1
    return bytes(data)


def fake_pe(sections=0):
    data = bytearray(0x80 + sections*40)
    data[:2] = b"MZ"
    struct.pack_into("<I", data, 0x3c, 0x40)
    data[0x40:0x44] = b"PE\x00\x00"
    struct.pack_into("<HH", data, 0x44, 0x8664, sections)
    struct.pack_into("<H", data, 0x54, 0)
    return bytes(data)


class ELFTests(unittest.TestCase):
    def test_elf64_le(self):
        self.assertEqual(elf_header(fake_elf())["bits"], 64)
        self.assertEqual(elf_header(fake_elf())["endian"], "little")

    def test_elf32_be(self):
        self.assertEqual(elf_header(fake_elf(32,"big")),
                         {"format":"ELF","bits":32,"endian":"big"})

    def test_invalid_magic(self):
        with self.assertRaises(FormatError): elf_header(b"NOT_ELF"*20)

    def test_truncated_elf(self):
        with self.assertRaises(FormatError): elf_header(fake_elf()[:20])

    def test_invalid_class(self):
        data = bytearray(fake_elf()); data[4] = 9
        with self.assertRaises(FormatError): elf_header(bytes(data))

    def test_invalid_version(self):
        data = bytearray(fake_elf()); data[6] = 0
        with self.assertRaises(FormatError): elf_header(bytes(data))


class PETests(unittest.TestCase):
    def test_minimal_pe(self):
        self.assertEqual(pe_header(fake_pe())["machine"], 0x8664)

    def test_two_sections(self):
        self.assertEqual(pe_header(fake_pe(sections=2))["sections"], 2)

    def test_mz_missing(self):
        with self.assertRaises(FormatError):pe_header(b"xx"+fake_pe()[2:])

    def test_pe_signature_missing(self):
        data=bytearray(fake_pe()); data[0x40:0x44]=b"NOPE"
        with self.assertRaises(FormatError):pe_header(bytes(data))

    def test_offset_out_of_bounds(self):
        data=bytearray(fake_pe()); struct.pack_into("<I",data,0x3c,0xffffffff)
        with self.assertRaises(FormatError):pe_header(bytes(data))

    def test_section_table_truncated(self):
        with self.assertRaises(FormatError):pe_header(fake_pe(sections=2)[:167])

    def test_too_short_for_dos_header(self):
        with self.assertRaises(FormatError):pe_header(b"MZ")


class WASMTests(unittest.TestCase):
    def test_empty_wasm(self):
        self.assertEqual(wasm_sections(b"\x00asm\x01\x00\x00\x00"),[])

    def test_known_section(self):
        data=b"\x00asm\x01\x00\x00\x00" + bytes([1,1,0])
        self.assertEqual(wasm_sections(data),[(1,1)])

    def test_custom_section(self):
        data=b"\x00asm\x01\x00\x00\x00" + bytes([0,2,1,65])
        self.assertEqual(wasm_sections(data),[(0,2)])

    def test_reject_wrong_magic(self):
        with self.assertRaises(FormatError):wasm_sections(b"BAD!\x01\x00\x00\x00")

    def test_reject_truncated_section(self):
        with self.assertRaises(FormatError):
            wasm_sections(b"\x00asm\x01\x00\x00\x00"+bytes([1,10,0]))

    def test_reject_duplicate_core_section(self):
        with self.assertRaises(FormatError):
            wasm_sections(b"\x00asm\x01\x00\x00\x00"+bytes([1,0,1,0]))

    def test_data_count_precedes_code_in_valid_spec_order(self):
        wasm=b"\x00asm\x01\x00\x00\x00"+bytes([12,1,0,10,0])
        self.assertEqual(wasm_sections(wasm),[(12,1),(10,0)])

    def test_reject_code_before_data_count(self):
        wasm=b"\x00asm\x01\x00\x00\x00"+bytes([10,0,12,1,0])
        with self.assertRaises(FormatError):wasm_sections(wasm)

    def test_uleb32_known_value(self):
        self.assertEqual(uleb32(bytes.fromhex("e5 8e 26"),0),(624485,3))

    def test_uleb32_reject_overflow(self):
        with self.assertRaises(FormatError):uleb32(b"\xff\xff\xff\xff\x10",0)

    def test_uleb32_reject_incomplete(self):
        with self.assertRaises(FormatError):uleb32(b"\x80",0)

    def test_uleb32_reject_invalid_offset(self):
        with self.assertRaises(FormatError):uleb32(b"\x01",-1)


class DyrxTests(unittest.TestCase):
    def test_empty_records(self):
        self.assertEqual(decode_dyrx(encode_dyrx([])),[])

    def test_one_record(self):
        self.assertEqual(decode_dyrx(encode_dyrx([b"abc"])),[b"abc"])

    def test_unicode_payload(self):
        word="Пловдив".encode()
        self.assertEqual(decode_dyrx(encode_dyrx([word])),[word])

    def test_many_small_records(self):
        rows=[bytes([x]) for x in range(64)]
        self.assertEqual(decode_dyrx(encode_dyrx(rows)),rows)

    def test_bad_checksum(self):
        data=bytearray(encode_dyrx([b"abc"]));data[-1]^=1
        with self.assertRaises(FormatError):decode_dyrx(bytes(data))

    def test_bad_version(self):
        data=bytearray(encode_dyrx([]));data[4]=9
        with self.assertRaises(FormatError):decode_dyrx(bytes(data))

    def test_bad_count(self):
        data=bytearray(encode_dyrx([]));data[5]=65
        with self.assertRaises(FormatError):decode_dyrx(bytes(data))

    def test_truncated_record(self):
        data=encode_dyrx([b"abc"])
        with self.assertRaises(FormatError):decode_dyrx(data[:-3])

    def test_declared_size_larger_than_real_payload(self):
        data=bytearray(encode_dyrx([b"abc"]))
        struct.pack_into("<H",data,7,1000)
        with self.assertRaises(FormatError):decode_dyrx(bytes(data))

    def test_trailing_data(self):
        with self.assertRaises(FormatError):decode_dyrx(encode_dyrx([])+b"extra")

    def test_reject_too_many_records(self):
        with self.assertRaises(FormatError):encode_dyrx([b"x"]*65)

    def test_reject_oversized_record(self):
        with self.assertRaises(FormatError):encode_dyrx([b"x"*4097])

    def test_multiple_records(self):
        rows=[b"",b"1234",b"\x00"*20]
        self.assertEqual(decode_dyrx(encode_dyrx(rows)),rows)


class Measurements(unittest.TestCase):
    def test_entropy_empty(self):
        self.assertEqual(byte_entropy(b""),0)

    def test_entropy_constant(self):
        self.assertEqual(byte_entropy(b"A"*128),0)

    def test_entropy_full_alphabet(self):
        self.assertAlmostEqual(byte_entropy(bytes(range(256))),8.0)

    def test_sha256_fixture(self):
        self.assertEqual(sha256(b"abc"),hashlib.sha256(b"abc").hexdigest())


if __name__=="__main__":
    unittest.main()
