---
title: 모든 기기에서 시청
description: 휴대폰, TV, 컴퓨터에 Moonfin을 설치한 뒤 jfapp.xyz에 연결하세요.
sidebar:
  label: 어디서나 시청
  order: 4
---

화면을 고르고 **Moonfin**을 설치한 뒤 **`jfapp.xyz`**를 입력하세요. 모든 기기의 서버 주소입니다.

:::info
계정이 먼저 필요하신가요? [계정 설정](/ko/docs/jellyfin/set-up-account/)을 참고하세요. 없는 영화가 있나요? [요청하기](/ko/docs/jellyfin/request-titles/)를 참고하세요. 버퍼링이나 연결 문제인가요? [문제 해결](/ko/docs/jellyfin/troubleshooting/)을 참고하세요.
:::

## 휴대폰

### Android

1. Google Play에서 [Moonfin](https://play.google.com/store/apps/details?id=org.moonfin.androidtv)을 설치합니다.
2. **서버 추가**를 탭하고 `jfapp.xyz`를 입력합니다 (`https://` 없음).
3. 사용자 이름과 비밀번호로 로그인합니다.

**문제가 생기면**

- “서버를 찾을 수 없음” — `jfapp.xyz`만 쓰고, VPN을 끈 뒤 다시 시도하세요.
- 영상만 나오고 소리 없음 — 설정에서 **Direct play**를 끄거나 화질을 낮추세요.

### iPhone, iPad & Apple TV

1. App Store에서 [Moonfin](https://apps.apple.com/app/moonfin/id6761283970)을 설치합니다 (iOS / tvOS 18 이상 필요).
2. **서버에 연결**을 탭하고 `jfapp.xyz`를 입력합니다.
3. 사용자 이름과 비밀번호로 로그인합니다.

자세한 안내: [iPhone에서 시청](/ko/docs/jellyfin/watch-on-iphone/).

**문제가 생기면**

- 셀룰러에서 연결 안 됨 — Wi‑Fi를 쓰거나 브라우저에서 [jfapp.xyz](https://jfapp.xyz)를 여세요.
- AirPlay — Moonfin에서 먼저 재생한 뒤, 제어 센터에서 스피커나 Apple TV를 선택하세요.

## TV

### Android TV & Google TV

1. TV의 Play Store에서 **[Moonfin](https://play.google.com/store/apps/details?id=org.moonfin.androidtv)**을 설치합니다.
2. 앱 실행 → **서버 추가** → `jfapp.xyz` 입력.
3. 로그인 후 시청을 시작하세요.

### Fire TV

1. **설정 → My Fire TV → 정보**에서 **Fire OS**인지 **Vega OS**인지 확인하세요 (Fire TV Stick 4K Select 이상은 Vega OS).
2. 스틱의 Amazon Appstore에서 **[Moonfin](https://www.amazon.com/Moonfin/dp/B0H76BG3DW)**을 설치합니다.
3. **서버 추가** → `jfapp.xyz` → 로그인.

Vega OS에서 스토어에 모델용 목록이 없으면 [다운로드](/Downloads/) 페이지의 [Vega 사이드로드 패키지](https://github.com/Moonfin-Client/Smart-TV/releases/latest)를 사용하세요.

**문제가 생기면**

- 리모컨이 느림 — 앱을 다시 시작하거나, 저장 공간이 적으면 스틱을 재부팅하세요.
- 4K가 끊김 — 재생 설정에서 화질을 1080p로 낮추세요.

### Xbox, Roku, Samsung, LG

Moonfin은 Xbox, Roku, Samsung Tizen, LG webOS도 지원합니다. 모든 설치 링크는 [다운로드](/Downloads/) 페이지에 있습니다.

## 컴퓨터

### 웹 브라우저 (가장 빠름)

[jfapp.xyz](https://jfapp.xyz)를 여세요 — 설치가 필요 없습니다.

**문제가 생기면**

- 페이지가 깨짐 — 강력 새로고침 (`Ctrl + F5` 또는 `Cmd + Shift + R`). 필요하면 `jfapp.xyz` 쿠키를 지우세요.
- 계속 버퍼링 — 재생 중 톱니바퀴에서 화질을 낮추세요. 연결이 느리면 [추가 소스(지구본)를 끄세요](/ko/docs/jellyfin/remote-stream/), 또는 [문제 해결 체크리스트](/ko/docs/jellyfin/troubleshooting/)를 따르세요.

### Windows, Mac & Linux 앱

1. OS에 맞는 [Moonfin](https://moonfin.io/)을 다운로드합니다 (Microsoft Store, App Store, Flathub 또는 설치 파일).
2. 서버 `jfapp.xyz`를 추가하고 로그인합니다.

**문제가 생기면**

- 재생이 이상하거나 끊김 — Moonfin을 최신으로 업데이트한 뒤, 플레이어에서 화질을 낮춰 보세요.
- 소리와 영상이 어긋남 — 그래픽 드라이버와 앱을 최신으로 업데이트하세요.

설치 링크를 한곳에서 보려면 [다운로드](/Downloads/) 페이지를 참고하세요. 그래도 안 되면 [문제 해결](/ko/docs/jellyfin/troubleshooting/)을 확인하세요.
