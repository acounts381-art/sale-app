import { BleClient } from '@capacitor-community/bluetooth-le';

const KEY = 'printerInfo';
const SVCS = [
  '000018f0-0000-1000-8000-00805f9b34fb',
  'e7810a71-73ae-499d-8c15-faa9aef0c3f2',
  '49535343-fe7d-4ae5-8fa9-9fafd205e455',
  '0000ff00-0000-1000-8000-00805f9b34fb',
  '0000fee7-0000-1000-8000-00805f9b34fb'
];
let inited = false;

async function init() {
  if (!inited) {
    await BleClient.initialize({ androidNeverForLocation: true });
    inited = true;
  }
}
function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
function forget() { try { localStorage.removeItem(KEY); } catch (e) {} }

async function findWritable(deviceId) {
  const svcs = await BleClient.getServices(deviceId);
  for (const s of svcs) {
    for (const c of s.characteristics) {
      if (c.properties.write || c.properties.writeWithoutResponse) {
        return { service: s.uuid, char: c.uuid, noResp: !c.properties.write };
      }
    }
  }
  throw new Error('no write characteristic');
}

async function connectSaved() {
  const p = load();
  if (!p) return null;
  try { await BleClient.connect(p.deviceId, () => {}); return p; } catch (e) { return null; }
}

async function connectNew() {
  const dev = await BleClient.requestDevice({ optionalServices: SVCS });
  await BleClient.connect(dev.deviceId, () => {});
  const w = await findWritable(dev.deviceId);
  const p = { deviceId: dev.deviceId, ...w };
  save(p);
  return p;
}

async function send(p, bytes) {
  for (let o = 0; o < bytes.length; o += 100) {
    const chunk = new DataView(bytes.slice(o, o + 100).buffer);
    if (p.noResp) await BleClient.writeWithoutResponse(p.deviceId, p.service, p.char, chunk);
    else await BleClient.write(p.deviceId, p.service, p.char, chunk);
    await new Promise((r) => setTimeout(r, 30));
  }
}

// Page isi function se print karta hai. Printer ek baar connect hone ke baad dobara nahi poochta.
window.nativePrintBytes = async function (bytes) {
  await init();
  let p = await connectSaved();
  if (p) {
    try { await send(p, bytes); return; } catch (e) { forget(); }
  }
  p = await connectNew();
  await send(p, bytes);
};
