/* AI 협의방 서비스 워커 — 홈 화면 앱 설치를 위한 최소 구성.
   캐시를 쓰지 않습니다: 화면은 항상 서버의 최신 파일을 그대로 받아옵니다.
   (방 열쇠는 여기에도, 어디에도 저장되지 않습니다.) */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () { /* 통과: 가로채지 않고 네트워크로 보냅니다 */ });
