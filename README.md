# Sale App - APK banane ka tareeqa

1. GitHub par naya repository banayen (New repository).
2. Is zip ki saari files (src, scripts, .github, package.json, capacitor.config.json, .gitignore) repository mein upload karen.
3. GitHub par Actions tab kholen, "Build APK" chunen, "Run workflow" dabayen (push par apne aap bhi chalta hai).
4. 5-8 minute baad run mein neeche "Artifacts" mein "sale-app-apk" download karen, zip kholen, andar app-debug.apk hai.
5. APK phone mein install karen. Pehli dafa print par Bluetooth printer chunen; uske baad dobara nahi poochega.

Notes:
- Printer Bluetooth LE (BLE) hona chahiye. Aam classic Bluetooth printer is plugin se connect nahi hota.
- App ka data (brands, rates, outlets, bills) phone ke andar save hota hai.
- Page mein tabdeeli ke liye src/index.html badlen aur repository mein update karen, APK dobara ban jayegi.
