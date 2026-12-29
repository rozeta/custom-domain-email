# 개인 도메인으로 무료 이메일 만드는 법

**[내게 맞는 설정 찾기](https://rozeta.github.io/custom-domain-email/)** · [English guide](https://rozeta.github.io/custom-domain-email/en/) · [Srebi mail app](https://github.com/rozeta/srebi)

도메인을 이미 가지고 있다면, 메일 구독료 없이 Gmail에서 받을 수 있습니다. 중요한 건 다음 세 가지를 나누어 결정하는 일입니다.

| 원하는 것 | 시작 방법 | 놓치기 쉬운 조건 |
| --- | --- | --- |
| `hello@example.com`으로 온 메일을 Gmail에서 읽기 | [Cloudflare Email Routing 설정](https://rozeta.github.io/custom-domain-email/#forward) | 기존 MX를 변경하면 도메인 전체의 수신에 영향을 줍니다. |
| 내 주소를 보낸 사람으로 표시하기 | [Gmail의 다른 주소로 보내기](https://rozeta.github.io/custom-domain-email/#send) | 발신 서비스와 주소 인증이 필요합니다. |
| 컴퓨터에 직접 보관하고 백업하기 | [스레비 설정과 실제 한계](https://rozeta.github.io/custom-domain-email/#local) | 직접 발신은 통신사 허용, TCP 25, 주소 인증 및 수신 서버 정책에 영향을 받습니다. |

사용 목적, 기존 메일 사용 여부, 회선 조건에 따라 단계별 체크리스트를 내려받을 수 있습니다. 도구는 주소를 수집하거나 DNS를 수정하지 않습니다. 도메인 구입·갱신과 서비스 한도 초과 비용은 별도입니다.

## GitHub에서 바로 따라 하기

예시는 `hello@example.com`입니다. 본인이 관리하는 도메인을 사용하세요. 이미 메일을 받고 있다면 MX를 유지하고 기존 서비스에서 주소나 별칭을 추가할 수 있는지 먼저 확인하세요.

1. **Gmail에서 받기** — Cloudflare DNS에서 메일을 처음 설정한다면 Email Routing을 열고 표시된 DNS 변경 내역을 확인합니다. [전달 대상](https://developers.cloudflare.com/email-service/configuration/destination-addresses/)에 본인 Gmail을 추가하고 인증합니다. [수신 규칙](https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/)에서 `hello`를 해당 Gmail로 전달합니다. 다른 본인 계정에서 시험 메일을 보내 도착 여부를 확인합니다.
2. **내 도메인 주소로 답장하기** — 기존 업체가 발신 서버(SMTP)를 제공하는지와 [무료 범위](https://developers.cloudflare.com/email-service/platform/pricing/)를 확인합니다. Gmail의 [다른 주소에서 메일 보내기](https://support.google.com/mail/answer/22370?hl=ko)에 주소와 필요한 발신 서버를 등록하고 인증합니다. 시험 메일에 답장한 뒤 상대편에 표시된 보낸 사람 주소도 확인합니다.
3. **내 PC에 보관하고 싶을 때** — [스레비 설치 안내](https://github.com/rozeta/srebi/blob/main/INSTALL.md)를 따라 검증한 소스 폴더에서 `npm run onboard`로 모의 수신과 복구를 먼저 시험합니다. 스레비로 직접 받으려면 Gmail 전달 규칙과 별도로 [수신용 Worker](https://github.com/rozeta/srebi/blob/main/selfhost/cloud/README.md)를 설정해야 합니다. 같은 주소의 전달 목적지를 바꾸기 전에 기존 수신에 미칠 영향을 확인합니다. [실제 발신 호환성](https://github.com/rozeta/srebi/blob/main/COMPATIBILITY.md)과 [백업 복구 조건](https://github.com/rozeta/srebi/blob/main/BACKUP.md)도 확인하세요.

### AI에게 설치를 맡길 때

> https://github.com/rozeta/srebi 에서 INSTALL.md를 읽고 최신 공식 배포본과 체크섬을 확인해 스레비를 설치해 줘. 기존 메일과 브라우저 등록을 유지하고, 최초 등록과 Google 동의는 내가 할게. DNS 변경이나 실제 발송 없이 백업 설정까지 안내해 줘.

## Free custom domain email setup

Use the [interactive guide](https://rozeta.github.io/custom-domain-email/en/) to choose forwarding, a separate outgoing mail service or a local mailbox. Your selections stay in the browser. The guide is maintained by the developer of Srebi and contains no affiliate links.

If you already use email on this domain, preserve your MX records and ask your provider about aliases first. For a new domain, [verify the destination](https://developers.cloudflare.com/email-service/configuration/destination-addresses/) and [create a forwarding rule](https://developers.cloudflare.com/email-service/configuration/email-routing-addresses/). [Sending from your own address in Gmail](https://support.google.com/mail/answer/22370?hl=en) requires separate verification and may require an SMTP account. Test delivery and the visible From address using a second mailbox you own.

For a local inbox, [install Srebi from GitHub](https://github.com/rozeta/srebi/blob/main/INSTALL.md). Run `npm run onboard` from the verified source for an offline rehearsal. The app has a Korean interface. Check [delivery restrictions](https://github.com/rozeta/srebi/blob/main/COMPATIBILITY.md) before switching. Domain renewals and provider fees may apply.

## Contributing

Edit the static files in `docs/`. Run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` to preview. Run `node --test test/*.mjs` for offline checks. No dependencies, build step or tracking scripts. Review current provider documentation before changing any cost or delivery claims.

The Srebi icon comes from [rozeta/srebi](https://github.com/rozeta/srebi). This guide and its source are available under [AGPL-3.0-only](LICENSE).
