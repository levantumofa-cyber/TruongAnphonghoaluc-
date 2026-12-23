import test from 'node:test';
import assert from 'node:assert/strict';
import { detectInstallPlatform } from './pwa';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
const MAC_SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15';
const WINDOWS_EDGE = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0';
const FIREFOX = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:146.0) Gecko/20100101 Firefox/146.0';

test('install guide matches the device', () => {
  assert.equal(detectInstallPlatform(IPHONE, 5), 'ios');
  assert.equal(detectInstallPlatform(MAC_SAFARI, 5), 'ios', 'iPad in desktop mode');
  assert.equal(detectInstallPlatform(MAC_SAFARI, 0), 'mac-safari');
  assert.equal(detectInstallPlatform(ANDROID, 5), 'android');
  assert.equal(detectInstallPlatform(WINDOWS_EDGE), 'desktop');
  assert.equal(detectInstallPlatform(FIREFOX), 'other');
});

test('built-in browsers of chat apps are recognised before the phone type', () => {
  assert.equal(detectInstallPlatform(`${IPHONE} Zalo iOS/500`, 5), 'in-app');
  assert.equal(detectInstallPlatform(`${ANDROID} [FB_IAB/FB4A;FBAV/500.0]`, 5), 'in-app');
});
