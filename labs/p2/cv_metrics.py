"""Stdlib computer-vision metrics lab for the DYRAXIUM CV course.

Synthetic grayscale images only. No OpenCV, no personal photos.
"""
from __future__ import annotations

from collections import Counter
import json
import math
from pathlib import Path


def read_ppm(text: str) -> list[list[int]]:
    lines = [line.strip() for line in text.splitlines() if line.strip() and not line.startswith("#")]
    if not lines or lines[0] != "P2":
        raise ValueError("invalid_header")
    try:
        width, height = [int(part) for part in lines[1].split()]
        maxval = int(lines[2])
        pixels = [int(part) for part in " ".join(lines[3:]).split()]
    except (IndexError, ValueError) as exc:
        raise ValueError("invalid_header") from exc
    if width <= 0 or height <= 0 or maxval != 255 or len(pixels) != width * height:
        raise ValueError("invalid_header")
    if any(p < 0 or p > 255 for p in pixels):
        raise ValueError("invalid_pixel")
    return [pixels[i * width : (i + 1) * width] for i in range(height)]


def write_ppm(image: list[list[int]]) -> str:
    height, width = len(image), len(image[0])
    body = "\n".join(" ".join(str(p) for p in row) for row in image)
    return f"P2\n{width} {height}\n255\n{body}\n"


def resize_nearest(image: list[list[int]], width: int, height: int) -> list[list[int]]:
    src_h, src_w = len(image), len(image[0])
    if width <= 0 or height <= 0:
        raise ValueError("invalid_shape")
    out = []
    for y in range(height):
        src_y = min(src_h - 1, y * src_h // height)
        out.append([image[src_y][min(src_w - 1, x * src_w // width)] for x in range(width)])
    return out


def crop(image: list[list[int]], x: int, y: int, width: int, height: int) -> list[list[int]]:
    if x < 0 or y < 0 or width <= 0 or height <= 0 or y + height > len(image) or x + width > len(image[0]):
        raise ValueError("crop_out_of_bounds")
    return [row[x : x + width] for row in image[y : y + height]]


def histogram(image: list[list[int]]) -> list[int]:
    counts = [0] * 256
    for row in image:
        for pixel in row:
            counts[pixel] += 1
    return counts


def train_mean_std(images: list[list[list[int]]]) -> tuple[float, float]:
    values = [pixel for image in images for row in image for pixel in row]
    if not values:
        raise ValueError("empty_train")
    mean = sum(values) / len(values)
    var = sum((v - mean) ** 2 for v in values) / len(values)
    return mean, math.sqrt(var)


def features(image: list[list[int]]) -> list[float]:
    values = [pixel for row in image for pixel in row]
    mean = sum(values) / len(values)
    var = sum((v - mean) ** 2 for v in values) / len(values)
    mask = [(x, y) for y, row in enumerate(image) for x, pixel in enumerate(row) if pixel >= 128]
    if not mask:
        raise ValueError("empty_mask")
    cx = sum(x for x, _ in mask) / len(mask)
    cy = sum(y for _, y in mask) / len(mask)
    return [mean, math.sqrt(var), cx, cy, float(len(mask))]


def iou(a: tuple[int, int, int, int], b: tuple[int, int, int, int]) -> float:
    ax1, ay1, ax2, ay2 = a
    bx1, by1, bx2, by2 = b
    if ax2 < ax1 or ay2 < ay1 or bx2 < bx1 or by2 < by1:
        raise ValueError("invalid_box")
    ix1, iy1, ix2, iy2 = max(ax1, bx1), max(ay1, by1), min(ax2, bx2), min(ay2, by2)
    inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)
    area_a = max(0, ax2 - ax1) * max(0, ay2 - ay1)
    area_b = max(0, bx2 - bx1) * max(0, by2 - by1)
    union = area_a + area_b - inter
    return 0.0 if union == 0 else inter / union


def match_detections(preds, truths, threshold=0.5):
    used = set()
    tp = 0
    for pred in preds:
        best = None
        best_iou = 0.0
        for idx, truth in enumerate(truths):
            if idx in used or pred["label"] != truth["label"]:
                continue
            score = iou(pred["box"], truth["box"])
            if score > best_iou:
                best, best_iou = idx, score
        if best is not None and best_iou >= threshold:
            used.add(best)
            tp += 1
    fp = len(preds) - tp
    fn = len(truths) - tp
    precision = tp / (tp + fp) if tp + fp else 0.0
    recall = tp / (tp + fn) if tp + fn else 0.0
    return {"tp": tp, "fp": fp, "fn": fn, "precision": precision, "recall": recall}


def make_shape(kind: str, background: int = 10, foreground: int = 220) -> list[list[int]]:
    image = [[background for _ in range(8)] for _ in range(8)]
    if kind == "circle":
        for y in range(2, 6):
            for x in range(2, 6):
                if (x - 3.5) ** 2 + (y - 3.5) ** 2 <= 4.2:
                    image[y][x] = foreground
    elif kind == "square":
        for y in range(2, 6):
            for x in range(2, 6):
                image[y][x] = foreground
    elif kind == "triangle":
        for y in range(2, 7):
            width = y - 1
            for x in range(4 - width // 2, 4 + width // 2 + 1):
                if 0 <= x < 8:
                    image[y][x] = foreground
    else:
        raise ValueError("unknown_shape")
    return image


def build_dataset(seed: int = 7):
    rows = []
    kinds = ["circle", "square", "triangle"]
    for group in range(6):
        kind = kinds[group % 3]
        rows.append({"id": f"g{group}-a", "group": group, "label": kind, "image": make_shape(kind)})
        rows.append({"id": f"g{group}-b", "group": group, "label": kind, "image": make_shape(kind, background=12)})
    train = [row for row in rows if row["group"] < 4]
    valid = [row for row in rows if row["group"] >= 4]
    return train, valid, seed


def majority_baseline(train, items):
    label = Counter(row["label"] for row in train).most_common(1)[0][0]
    return [label for _ in items]


def train_centroids(train):
    buckets: dict[str, list[list[float]]] = {}
    for row in train:
        buckets.setdefault(row["label"], []).append(features(row["image"]))
    centroids = {}
    for label, vectors in buckets.items():
        centroids[label] = [sum(v[i] for v in vectors) / len(vectors) for i in range(len(vectors[0]))]
    return centroids


def predict(centroids, image):
    vector = features(image)
    def dist(label):
        return math.sqrt(sum((a - b) ** 2 for a, b in zip(vector, centroids[label])))
    return min(sorted(centroids), key=dist)


def accuracy(y_true, y_pred) -> float:
    return sum(a == b for a, b in zip(y_true, y_pred)) / len(y_true)


def confusion(y_true, y_pred, labels):
    matrix = {a: {b: 0 for b in labels} for a in labels}
    for truth, pred in zip(y_true, y_pred):
        matrix[truth][pred] += 1
    return matrix


def macro_f1(y_true, y_pred, labels) -> float:
    scores = []
    for label in labels:
        tp = sum(t == label and p == label for t, p in zip(y_true, y_pred))
        fp = sum(t != label and p == label for t, p in zip(y_true, y_pred))
        fn = sum(t == label and p != label for t, p in zip(y_true, y_pred))
        precision = tp / (tp + fp) if tp + fp else 0.0
        recall = tp / (tp + fn) if tp + fn else 0.0
        scores.append(0.0 if precision + recall == 0 else 2 * precision * recall / (precision + recall))
    return sum(scores) / len(scores)


def apply_brightness(image, delta):
    return [[max(0, min(255, pixel + delta)) for pixel in row] for row in image]


def report(seed: int = 7) -> dict:
    train, valid, seed = build_dataset(seed)
    labels = ["circle", "square", "triangle"]
    centroids = train_centroids(train)
    y_true = [row["label"] for row in valid]
    y_pred = [predict(centroids, row["image"]) for row in valid]
    base = majority_baseline(train, valid)
    noisy = [predict(centroids, apply_brightness(row["image"], 30)) for row in valid]
    return {
        "seed": seed,
        "train": len(train),
        "valid": len(valid),
        "majority_accuracy": accuracy(y_true, base),
        "centroid_accuracy": accuracy(y_true, y_pred),
        "macro_f1": macro_f1(y_true, y_pred, labels),
        "confusion": confusion(y_true, y_pred, labels),
        "brightness_accuracy": accuracy(y_true, noisy),
        "limitations": "synthetic shapes only; not a real-photo benchmark",
    }


def demo() -> dict:
    return report()


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--demo", action="store_true")
    parser.add_argument("--report")
    args = parser.parse_args()
    payload = report()
    if args.report:
        Path(args.report).write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(payload, indent=2))
