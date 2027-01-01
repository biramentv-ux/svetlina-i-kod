"""Self-contained CV metric checks on synthetic images."""
import unittest

from cv_metrics import (
    accuracy, apply_brightness, build_dataset, confusion, crop, features, histogram,
    iou, majority_baseline, make_shape, match_detections, predict, read_ppm,
    report, resize_nearest, train_centroids, train_mean_std, write_ppm,
)


class CvMetricsTests(unittest.TestCase):
    def test_ppm_round_trip_and_invalid_header(self):
        image = make_shape("square")
        parsed = read_ppm(write_ppm(image))
        self.assertEqual(parsed, image)
        with self.assertRaises(ValueError):
            read_ppm("P3\n8 8\n255\n")
        with self.assertRaises(ValueError):
            read_ppm("P2\n8 8\n255\n1 2 3")

    def test_resize_and_crop_shapes(self):
        image = make_shape("circle")
        small = resize_nearest(image, 4, 4)
        self.assertEqual((len(small), len(small[0])), (4, 4))
        cut = crop(image, 2, 2, 3, 3)
        self.assertEqual((len(cut), len(cut[0])), (3, 3))
        with self.assertRaises(ValueError):
            crop(image, 6, 6, 3, 3)

    def test_histogram_and_train_only_stats(self):
        image = make_shape("square")
        self.assertEqual(sum(histogram(image)), 64)
        train, valid, _ = build_dataset()
        mean, std = train_mean_std([row["image"] for row in train])
        leaked, _ = train_mean_std([row["image"] for row in train + valid])
        self.assertNotEqual(mean, leaked)
        self.assertGreaterEqual(std, 0)

    def test_group_split_has_no_leakage(self):
        train, valid, seed = build_dataset(7)
        self.assertEqual(seed, 7)
        self.assertTrue({row["group"] for row in train}.isdisjoint({row["group"] for row in valid}))

    def test_centroid_beats_majority_on_synthetic_shapes(self):
        train, valid, _ = build_dataset()
        y_true = [row["label"] for row in valid]
        centroids = train_centroids(train)
        pred = [predict(centroids, row["image"]) for row in valid]
        base = majority_baseline(train, valid)
        self.assertGreater(accuracy(y_true, pred), accuracy(y_true, base))
        self.assertEqual(sum(sum(row.values()) for row in confusion(y_true, pred, ["circle", "square", "triangle"]).values()), len(valid))

    def test_empty_mask_rejected(self):
        blank = [[10 for _ in range(8)] for _ in range(8)]
        with self.assertRaises(ValueError):
            features(blank)

    def test_iou_and_class_aware_matching(self):
        self.assertAlmostEqual(iou((0, 0, 2, 2), (1, 1, 3, 3)), 1 / 7)
        self.assertEqual(iou((0, 0, 1, 1), (2, 2, 3, 3)), 0.0)
        with self.assertRaises(ValueError):
            iou((2, 0, 1, 1), (0, 0, 1, 1))
        result = match_detections(
            [{"label": "circle", "box": (0, 0, 4, 4)}, {"label": "square", "box": (0, 0, 4, 4)}],
            [{"label": "circle", "box": (0, 0, 4, 4)}],
        )
        self.assertEqual(result["tp"], 1)
        self.assertEqual(result["fp"], 1)
        mismatch = match_detections(
            [{"label": "square", "box": (0, 0, 4, 4)}],
            [{"label": "circle", "box": (0, 0, 4, 4)}],
        )
        self.assertEqual(mismatch["tp"], 0)

    def test_shortcut_background_can_fool_mean_intensity(self):
        circle_dark = make_shape("circle", background=20)
        square_light = make_shape("square", background=200)
        mean = lambda img: sum(p for row in img for p in row) / 64
        self.assertLess(mean(circle_dark), mean(square_light))
        swapped = make_shape("circle", background=200)
        self.assertGreater(mean(swapped), 100)

    def test_report_is_deterministic(self):
        first = report(7)
        second = report(7)
        self.assertEqual(first, second)
        self.assertGreater(first["centroid_accuracy"], first["majority_accuracy"])
        noisy = apply_brightness(make_shape("circle"), 30)
        self.assertEqual(noisy[0][0], 40)


if __name__ == "__main__":
    unittest.main()
