/* Deliberately harmless, self-authored example for binary inspection.
 * There are no network operations, secrets, file writes or hidden behavior.
 * Build both with and without compiler optimization.
 */
#include <errno.h>
#include <limits.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    uint32_t magic;
    uint16_t count;
    uint16_t flags;
} Header;

static uint32_t checksum(unsigned int count) {
    uint32_t acc = UINT32_C(2166136261);
    for (unsigned int i = 0; i < count; ++i) {
        acc = (acc ^ i) * UINT32_C(16777619);
    }
    return acc;
}

static int classify(uint32_t value) {
    if (value == 0) return 0;
    if (value < 1000) return 1;
    return 2;
}

int main(int argc, char **argv) {
    if (argc != 2) {
        fputs("usage: own_fixture NUMBER_0_TO_100\n", stderr);
        return 2;
    }
    errno = 0;
    char *end = NULL;
    long parsed = strtol(argv[1], &end, 10);
    if (errno != 0 || !end || *end != '\0' || parsed < 0 || parsed > 100) {
        fputs("invalid input\n", stderr);
        return 2;
    }
    Header h = { UINT32_C(0x58525944), (uint16_t)parsed, 0 };
    uint32_t value = checksum(h.count);
    printf("%u %d\n", value, classify(value));
    return 0;
}
