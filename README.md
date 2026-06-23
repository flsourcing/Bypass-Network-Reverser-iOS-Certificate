# Bypass Network Reverser iOS Certificate

GitHub Pages site for installing the Reverser root CA on iPhone (Proxyman-style).

## Enable GitHub Pages

1. Push this repo to [github.com/flsourcing/Bypass-Network-Reverser-iOS-Certificate](https://github.com/flsourcing/Bypass-Network-Reverser-iOS-Certificate)
2. **Settings → Pages → Build and deployment → Source**: Deploy from branch `main`, folder `/ (root)`
3. Site URL: `https://flsourcing.github.io/Bypass-Network-Reverser-iOS-Certificate/`

## Usage

Open from **Bypass Network Reverser → Certificates → iOS Certificate**, or visit with query params:

```
https://flsourcing.github.io/Bypass-Network-Reverser-iOS-Certificate/?host=192.168.1.10&port=9090
```

Download links point at the running desktop app (`/api/intercept/ios-profile.mobileconfig` and `/api/intercept/ca.pem`).

## Trust on iOS

1. Install the downloaded profile
2. **Settings → General → About → Certificate Trust Settings**
3. Enable full trust for **Bypass Network Reverser Root CA**
