"""Regression tests use synthetic bytes in isolated temp roots, never original media."""
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

NAMES = ['KAI-IMG-01 — Master Product Reference.png', 'KAI-IMG-02 — Packaging Hero.png', 'KAI-IMG-03 — Whole Chocolate.png', 'KAI-IMG-04 — Chocolate Break.png', 'KAI-IMG-05 — Liquid Chocolate Transition.png']

class SourceProtectionTests(unittest.TestCase):
    def fixture(self, directory):
        root = Path(directory)
        (root / 'scripts').mkdir()
        shutil.copyfile(Path(__file__).with_name('optimize-images.py'), root / 'scripts/optimize-images.py')
        for name in NAMES:
            (root / name).write_bytes(b'synthetic changed source, not original media')
        return root

    def test_changed_source_rejected_before_any_derivative_write(self):
        with tempfile.TemporaryDirectory(prefix='kai-image-test-') as directory:
            root = self.fixture(directory)
            result = subprocess.run([sys.executable, str(root / 'scripts/optimize-images.py')], capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('Unaudited source', result.stderr)
            self.assertFalse((root / 'static').exists())

    def test_renamed_source_is_not_accepted_by_prefix(self):
        with tempfile.TemporaryDirectory(prefix='kai-image-test-') as directory:
            root = self.fixture(directory)
            (root / NAMES[0]).rename(root / 'KAI-IMG-01 replacement.png')
            result = subprocess.run([sys.executable, str(root / 'scripts/optimize-images.py')], capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('Missing audited source', result.stderr)
            self.assertFalse((root / 'static').exists())

if __name__ == '__main__':
    unittest.main()
