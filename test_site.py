from pathlib import Path
import unittest
ROOT = Path(__file__).resolve().parents[1]
class StaticSiteTests(unittest.TestCase):
    def test_assets_exist(self):
        for name in ('index.html','styles.css','script.js','.nojekyll'):
            self.assertTrue((ROOT / name).exists(), name)
    def test_safe_unavailable_state(self):
        html = (ROOT / 'index.html').read_text(encoding='utf-8')
        js = (ROOT / 'script.js').read_text(encoding='utf-8')
        self.assertIn('id="start" disabled', html)
        self.assertIn('startButton.disabled = true', js)
        self.assertIn('14.04', html)
    def test_no_fake_exploit_files(self):
        self.assertFalse(any(ROOT.glob('*.bin')))
        self.assertFalse(any(ROOT.glob('*.elf')))
if __name__ == '__main__': unittest.main()
