"""Self-contained, read-only PE RVA mapping exercise on synthetic fixtures only.

Run: python3 -m unittest labs/reverse-engineering/test_pe_rva_lab.py -v
No executable files are opened or run.
"""
import unittest


class MappingError(ValueError):
    pass


def rva_to_file_offset(rva: int, sections: list[tuple[int, int, int, int]], file_size: int) -> int:
    """Map a section-backed RVA to a file offset.

    Each section is (virtual_address, virtual_size, raw_pointer, raw_size).
    This is a pedagogical subset, not a complete PE loader.
    """
    if type(rva) is not int or type(file_size) is not int or rva < 0 or file_size < 0:
        raise MappingError("invalid RVA or file size")
    # Conservative teaching policy: overlapping virtual ranges are ambiguous,
    # even if one section contributes only zero-filled virtual bytes.
    validated = []
    for descriptor in sections:
        if len(descriptor) != 4:
            raise MappingError("invalid section descriptor")
        va, virtual_size, raw_pointer, raw_size = descriptor
        if any(type(x) is not int or x < 0 for x in descriptor):
            raise MappingError("invalid section descriptor")
        validated.append((va, virtual_size, raw_pointer, raw_size))

    matches = [item for item in validated
               if item[0] <= rva < item[0] + max(item[1], item[3])]
    if len(matches) != 1:
        raise MappingError("unmapped or ambiguous RVA")
    va, virtual_size, raw_pointer, raw_size = matches[0]
    delta = rva - va
    if delta >= raw_size:
        raise MappingError("RVA refers to zero-filled virtual data, not file bytes")
    offset = raw_pointer + delta
    if offset >= file_size or raw_pointer + raw_size > file_size:
        raise MappingError("section raw bytes exceed file bounds")
    return offset


class RVAMappingTests(unittest.TestCase):
    def setUp(self):
        # Fictional section: RVA 0x1000..0x11ff -> file 0x400..0x5ff.
        self.sections = [(0x1000, 0x300, 0x400, 0x200)]
        self.file_size = 0x800

    def test_worked_example(self):
        self.assertEqual(rva_to_file_offset(0x1120, self.sections, self.file_size), 0x520)

    def test_first_and_last_raw_byte(self):
        self.assertEqual(rva_to_file_offset(0x1000, self.sections, self.file_size), 0x400)
        self.assertEqual(rva_to_file_offset(0x11ff, self.sections, self.file_size), 0x5ff)

    def test_virtual_tail_has_no_file_offset(self):
        with self.assertRaises(MappingError):
            rva_to_file_offset(0x1200, self.sections, self.file_size)

    def test_unmapped_rva(self):
        with self.assertRaises(MappingError):
            rva_to_file_offset(0x3000, self.sections, self.file_size)

    def test_truncated_raw_section(self):
        with self.assertRaises(MappingError):
            rva_to_file_offset(0x1120, self.sections, 0x500)

    def test_overlapping_sections_ambiguous(self):
        with self.assertRaises(MappingError):
            rva_to_file_offset(0x1120, self.sections + [(0x1100, 0x100, 0x600, 0x100)], 0x800)

    def test_overlap_with_virtual_tail_rejected_in_both_orders(self):
        first = (0x1000, 0x300, 0x400, 0x100)
        second = (0x1100, 0x100, 0x600, 0x100)
        for sections in ([first, second], [second, first]):
            with self.subTest(sections=sections), self.assertRaisesRegex(MappingError, "ambiguous"):
                rva_to_file_offset(0x1120, sections, 0x800)

    def test_nonoverlapping_second_section_is_mapped(self):
        sections = self.sections + [(0x2000, 0x100, 0x600, 0x100)]
        self.assertEqual(rva_to_file_offset(0x2020, sections, 0x800), 0x620)

    def test_invalid_unselected_descriptor_is_rejected(self):
        with self.assertRaises(MappingError):
            rva_to_file_offset(0x1120, self.sections + [(0x3000, 0x100, -1, 0x100)], 0x800)

    def test_reject_negative_and_boolean(self):
        for bad in (-1, True, 1.5):
            with self.subTest(bad=bad), self.assertRaises(MappingError):
                rva_to_file_offset(bad, self.sections, self.file_size)

    def test_invalid_descriptor(self):
        with self.assertRaises(MappingError):
            rva_to_file_offset(0x1000, [(0x1000, 0x100, -1, 0x100)], 0x800)


if __name__ == "__main__":
    unittest.main()
