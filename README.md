# Bypass Network Reverser iOS Certificate

GitHub Pages hosts a **self-contained** root CA profile (Proxyman-style). No PC IP or proxy port is embedded — you configure Wi‑Fi proxy separately in Reverser.

## URLs

| URL | Purpose |
|-----|---------|
| [BypassNetworkReverser.mobileconfig](https://flsourcing.github.io/Bypass-Network-Reverser-iOS-Certificate/BypassNetworkReverser.mobileconfig) | **Auto-install** — open on iPhone Safari |
| [android.html](https://flsourcing.github.io/Bypass-Network-Reverser-iOS-Certificate/android.html) | **Android** — download CA (.pem) + install steps |
| [Site root](https://flsourcing.github.io/Bypass-Network-Reverser-iOS-Certificate/) | Redirects to profile download |
| [?guide=1](https://flsourcing.github.io/Bypass-Network-Reverser-iOS-Certificate/?guide=1) | Install instructions only |

## Trust on iOS

1. Install the downloaded profile
2. **Settings → General → About → Certificate Trust Settings**
3. Enable full trust for **Bypass Network Reverser Root CA**
4. Set Wi‑Fi proxy to your PC IPv4 + intercept port (e.g. 9090) in Reverser

## Regenerating the CA

From the Reverser repo (rotates CA — all devices must re-install):

```bash
rm -rf electron/bundled-ca
node scripts/generate-intercept-ca.mjs
```

Commit `electron/bundled-ca/` and the files in this repo, then push both repos.
