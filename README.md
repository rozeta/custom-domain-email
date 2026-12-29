# 개인 도메인으로 무료 이메일 만드는 법

**[내게 맞는 설정 찾기](https://rozeta.github.io/custom-domain-email/)** · [English guide](https://rozeta.github.io/custom-domain-email/en/) · [Srebi mail app](https://github.com/rozeta/srebi)

도메인을 이미 가지고 있다면, 메일 구독료 없이 Gmail에서 받을 수 있습니다. 중요한 건 다음 세 가지를 나누어 결정하는 일입니다.

| 원하는 것 | 시작 방법 | 놓치기 쉬운 조건 |
| --- | --- | --- |
| `hello@example.com`으로 온 메일을 Gmail에서 읽기 | [Cloudflare Email Routing 설정](https://rozeta.github.io/custom-domain-email/#forward) | 기존 MX를 변경하면 도메인 전체의 수신에 영향을 줍니다. |
| 내 주소를 보낸 사람으로 표시하기 | [Gmail의 다른 주소로 보내기](https://rozeta.github.io/custom-domain-email/#send) | 발신 서비스와 주소 인증이 필요합니다. |
| 컴퓨터에 직접 보관하고 백업하기 | [스레비 설정과 실제 한계](https://rozeta.github.io/custom-domain-email/#local) | 직접 발신은 통신사 허용, TCP 25, 주소 인증 및 수신 서버 정책에 영향을 받습니다. |

사용 목적, 기존 메일 사용 여부, 회선 조건에 따라 단계별 체크리스트를 내려받을 수 있습니다. 도구는 주소를 수집하거나 DNS를 수정하지 않습니다. 도메인 구입·갱신과 서비스 한도 초과 비용은 별도입니다.

## Free custom domain email setup

Use the [interactive guide](https://rozeta.github.io/custom-domain-email/en/) to choose forwarding, a separate outgoing mail service or a local mailbox. Your selections stay in the browser. The guide is maintained by the developer of Srebi and contains no affiliate links.

## Contributing

Edit the static files in `docs/`. Run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` to preview. Run `node --test test/*.mjs` for offline checks. No dependencies, build step or tracking scripts. Review current provider documentation before changing any cost or delivery claims.

The Srebi icon comes from [rozeta/srebi](https://github.com/rozeta/srebi). This guide and its source are available under [AGPL-3.0-only](LICENSE).
