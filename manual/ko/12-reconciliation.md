# 12. Daily Reconciliation(일일 대사)

<!-- sections 1-7 written (manual-gap-1) · one screen, recon.html · sections follow the order of the work: sales, money, card terminal, mark the day, look back -->

이 장은 날마다 매출과 돈을 맞춰 보는 사람 — 회계와 하루를 마감하는 매니저 — 을 위한 것입니다. 화면은 **Sales ▾** › **Daily Reconciliation** 에 있습니다(**Credit Notes** 다음).

<a id="recon-start"></a>
## 하루 열기
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b ; ims-auth.js · BUILD nav v30 -->
<!-- who: accounting, manager -->

**무엇인가**
**Daily Reconciliation** 은 하루를 한 화면에 모읍니다: 무엇을 팔았나, 돈이 얼마 들어왔나, 카드 단말기와 IMS 가 맞나, 누가 그날을 확인했나. 탭은 넷입니다: **Sales** · **Money received** · **Card terminal (TD)** · **Days**.

**누가**
- `recon` 권한이 있는 사람. 사람마다 켜는 권한입니다 — admin · supervisor 도 켜야 열립니다. 없으면 메뉴에 보이지 않습니다.
- 읽기만 켤 수도 있습니다. 그러면 숫자는 보이지만 **Upload CSV…** · **Match selected** · **Unlink** · **Mark as reconciled** · **Reopen…** 은 없습니다.

**어떻게**
1. **Sales ▾** 에서 **Daily Reconciliation** 을 누릅니다. 어제 날짜로 열립니다.
2. 날을 고릅니다: 날짜 칸 · **‹**(전날) · **›**(다음 날) · **Yesterday**(어제). 오늘 뒤의 날은 고를 수 없습니다.
3. 탭을 누릅니다. 탭을 바꿔도 날은 그대로입니다.
4. **By payment** 는 인보이스를 결제 방법별로 묶고, **By number** 는 번호 순으로 늘어놓습니다.
5. **Refresh** 는 숫자를 다시 읽습니다. **Print / PDF** 는 보고 있는 탭을 인쇄합니다.

**알아 둘 것**
- 주소에 날과 탭이 들어 있어, 즐겨찾기나 링크로 같은 화면을 다시 열 수 있습니다.
- **Sales** · **Money received** · **Card terminal (TD)** 맨 위 줄은 그날을 대사 완료했는지 보여 줍니다([완료 표시](#recon-close)).
- 표마다 **CSV** 단추가 있습니다. 엑셀 파일은 따로 없습니다 — CSV 를 엑셀로 엽니다.
- 서랍의 현금 세기와 카드 단말기 마감은 평소대로 화면 밖에서 합니다. 이 화면은 그 결과를 IMS 와 맞춰 보는 곳입니다.

<a id="recon-sales"></a>
## Sales 탭
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**보이는 것**
그날 발행한 인보이스와 크레딧 노트 전부 — 모든 출처: **B2B** · **Asung Shopify** · **Aone Shopify** · **POS**.

| 카드 | 뜻 |
|---|---|
| **Net sales** | 그날 발행한 인보이스 − 크레딧 노트 — 아래에 세전 금액과 세금 |
| **Invoices** · **Credit notes** | 몇 장인지와 합계 |
| **Paid on the day** | 이 인보이스에 그날 받은 돈 — "another day" 는 다른 날 받은 돈 |
| **Still owed** | "on these invoices, as of now"(이 인보이스에 지금 남은 돈) |
| **Money received** | 그날 날짜의 결제 전부 — 링크를 누르면 **Money received** 탭 |
| **QuickBooks** | QuickBooks 와 맞는 문서 수 · 살필 것 · 기다리는 것 · QuickBooks 에 없는 것 |

**Sales by source and branch** 는 출처 × 지점마다 **Invoices** · **Credit notes** · **Before tax** · **Tax** · **Total** 과 **Net sales** 줄을 보여 줍니다. "Before tax includes freight, charges and surcharges — so it is not the product-only net sales in Analytics."(세전에는 운임 · 비용 · 할증이 들어 있어 Analytics 의 제품만 순매출과 다르다)

**Invoices and credit notes** 는 문서마다 **Number** · **Customer** · **Customer reference** · **Source** · **Branch** · 금액 · **Paid** · **Credited** · **Still owed** · **Payments** · **QuickBooks** 를 보여 줍니다.

**알아 둘 것**
- "A date in orange = money received on another day. "of $…" = one payment covering several documents."(주황 날짜 = 다른 날 받은 돈 · "of $…" = 결제 하나가 여러 문서에 걸침)
- "Paid · Credited · Still owed are today's figures, so a past day shows payments that came in later too."(이 세 칸은 지금 값이라, 지난 날을 열면 그 뒤에 들어온 결제도 보인다)
- 이월(Opening) 인보이스와 취소된 문서는 목록에는 보이지만 합계에서는 빠집니다.
- 웹 오더와 손 오더가 한 인보이스에 섞이면 웹 스토어로 셉니다.
- **QuickBooks** 칸은 문서마다 **✓ matched** · **amount differs** · **tax differs** · **not in QBO** · **waiting** · **failed** · **changed since sent** 를 보여 줍니다. 틀린 것은 거기서 고칩니다([QuickBooks — 인보이스 · 크레딧 노트 보내기](01-sales.md#sales-quickbooks)).

<a id="recon-money"></a>
## Money received 탭
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**보이는 것**
그날 날짜의 손님 결제와 환불 전부 — 카운터 · 사무실 · 웹. 환불은 마이너스입니다. Void 된 결제와 이월 잔액은 목록에는 있지만 합계에서는 빠집니다.

| 카드 | 뜻 |
|---|---|
| **Money received** | 그날 합계 · 결제 수 · 환불이 있으면 환불 |
| **Cards and debit** | 지점별 카드 · 데빗 돈 |
| **On account (not attached)** | 아직 인보이스에 붙이지 않은 돈 — "not sent to QuickBooks until attached"(붙이기 전에는 QuickBooks 로 안 감) |
| **Toward older invoices** | 그날 전에 발행한 인보이스에 낸 돈 |
| **Left out of the totals** | Void 된 결제 · 이월 잔액 |
| **QuickBooks** | **OK**, 아니면 살필 결제 수 |
| **To check** | **Things to check** 의 줄 수 |
| **Changes to other days** | 오늘 정정하거나 Void 했는데 날짜는 다른 날인 결제 |

**Things to check(살필 것)**
틀렸을 수 있는 결제 목록입니다. 결제를 고치면(**Void** 또는 **Correct payment**) 그 줄이 사라집니다.

| Check | 뜻 |
|---|---|
| **possible duplicate** | 같은 손님 · 금액 · Reference 가 3 일 안에 또(CASH · EFT 같은 Reference 는 같은 날만). 짝은 "pair:" 로 보입니다 |
| **not the usual account** | 카드 · 데빗 · 현금 결제가 그 지점의 평소 계좌가 아닌 곳에 들어감 |
| **not a card — in the card account** | 카드 · 데빗이 아닌 결제가 카드 단말기 계좌에 들어감 |
| **card brand unknown** | Reference 가 VISA · MC · AMEX · DEBIT 로 시작하지 않음 |
| **method and reference disagree** | 예: 방법은 Debit 인데 Reference 는 VISA — 브랜드는 Reference 를 따릅니다 |
| **QuickBooks** | 보내기 실패 · 보낸 것 없음 · QuickBooks 와 더는 안 맞음 |

"Card payments are not checked for duplicates here — the same card is often used for several payments of the same amount. A card entered twice will show up when the TD terminal file is matched."(카드 결제는 여기서 중복을 보지 않는다 — 같은 카드로 같은 금액을 여러 번 내는 일이 흔하다. 두 번 적은 카드는 TD 단말기 파일을 맞출 때 드러난다)

**아래 표들**
- **By account** — 계좌 · 방법 · 지점.
- **Cards and debit by branch** — 브랜드별(Visa · MC · Amex · Debit) · 은행 피드 옮기기용. 브랜드는 Reference 에서 읽습니다.
- **Who recorded** — 결제를 누가 적었나 · 결제 조건이 있는 손님과 COD 손님으로 나눔. 정정한 결제는 처음 적은 사람으로 셉니다.
- 결제 목록 — 지점마다 현금 · 데빗 · Amex · MC · Visa · e-Transfer · 수표 · 계좌 입금 또는 송금 순서, 그다음 웹 결제 · 이월 잔액 · Void.

**알아 둘 것**
- 웹 결제의 지점은 그 결제가 붙은 인보이스의 지점입니다.
- 정정한 결제는 옛 줄이 새 줄 아래에 흐리게 보입니다.

<a id="recon-td-upload"></a>
## 카드 단말기 — TD 파일 올리기
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**무엇인가**
**Card terminal (TD)** 탭은 카드 단말기의 정산 거래를 IMS 에 적힌 카드 · 데빗 결제와 환불에 맞춰 봅니다. 먼저 단말기마다 그날 TD 파일을 올립니다.

**어떻게**
1. TD Merchant Insights 에서 **Transaction Search** 를 열고 그날을 **Export** 합니다 — 단말기마다 파일 하나.
2. **Card terminal (TD)** 탭에서 **Upload CSV…** 를 누르고 파일을 고릅니다. CSV 파일을 화면에 끌어 놓아도 됩니다.
3. **TD settled transactions** 표에 단말기마다 **Branch** · **Status**(**uploaded** · **not uploaded**) · **Lines** · **Amount** · **Uploaded** 가 나옵니다.

**알아 둘 것**
- 카드 번호는 끝 4 자리만 남습니다. 전체 번호는 내 컴퓨터 밖으로 나가지 않습니다.
- "Uploading the same file again only changes lines that differ."(같은 파일을 다시 올리면 다른 줄만 바뀐다) 파일이 덜 받아졌으면 다시 올립니다.
- 파일을 안 올린 지점은 맞추기에서 빠집니다: 그 지점의 IMS 카드 결제는 "TD not uploaded — waits for this branch's TD file", 차이는 **not uploaded** 로 보입니다. 문제로 세지 않습니다.
- 파일이 하나도 없으면 카드에 "upload the TD files first" 가 나옵니다.

<a id="recon-td-match"></a>
## 카드 단말기 — 짝 맞추기
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**무엇인가**
IMS 는 TD 줄마다 지점 · 카드 끝 4 자리 · 금액으로 IMS 결제를 찾아 짝을 짓습니다 — 같은 날 먼저, 그다음 앞뒤 3 일. Sale 줄은 카드 · 데빗 결제와, Return 줄은 카드 · 데빗 환불과 짝이 됩니다.

**맨 위 카드**
- **TD file** — 올린 단말기 수 · 빠진 단말기.
- **TD lines matched** — 예 "18 / 19". 다 맞으면 "every TD sale and return is matched".
- **IMS card payments / refunds not in TD** — TD 줄이 없는 IMS 줄. "a card entered twice shows here"(두 번 적은 카드가 여기 보인다).
- **Card totals TD − IMS** — **match**(맞음) · **differ**(다름).

**Card totals by branch**
"TD sales and returns against IMS card and debit payments and refunds dated this day (returns and refunds negative)"(그날 TD 판매 · 반품과 IMS 카드 · 데빗 결제 · 환불 — 반품 · 환불은 마이너스). 지점 × 브랜드마다 **TD lines** · **IMS payments** · **TD** · **IMS** · **TD − IMS**. 양쪽 다 순액입니다 — 환불은 양쪽 합계를 똑같이 줄이므로, 짝이 된 환불이 있는 날도 0.00 입니다.

**TD lines** — 줄마다 상태

| 상태 | 뜻 |
|---|---|
| **matched** | TD 줄 하나 · IMS 결제 하나 |
| **split card** | 같은 카드의 TD 줄 여럿을 더하면 IMS 결제 하나 |
| **one swipe, several payments** | TD 줄 하나가 IMS 결제 여럿(카드 한 번 · 인보이스 여럿) |
| **other day** | 앞뒤 3 일 안의 결제와 짝 |
| **matched by hand** | 사람이 손으로 짝 지음(아래) |
| **no match** | IMS 결제 · 환불을 못 찾음 |
| **not a sale or return** | 다른 종류의 TD 줄 — 세지 않음 |
| **no last 4** | IMS Reference 에 맞출 끝 4 자리가 없음 |

TD Return 이나 IMS 환불이면 상태 뒤에 **(refund)** 가 붙습니다 — 예 **matched (refund)** · **no match (refund)**.
줄에 메모가 붙기도 합니다: **date differs** · **card type differs** · **picked by account** · **several possible** · **amount differs** · **payment voided**.

**IMS card payments and refunds with no TD line**
어느 TD 줄과도 짝이 안 된 IMS 카드 · 데빗 결제와 환불입니다. 비어 있으면 "Every IMS card payment and refund has a TD line."
여기 줄이 있으면 보통 IMS 에 카드 결제를 두 번 적었거나, Reference 의 금액이나 끝 4 자리가 틀린 것입니다.

**어떻게 — 손으로 짝 짓기**
1. **IMS card payments and refunds with no TD line** 에서 줄을 체크합니다.
2. **TD lines** 에서 그와 맞는 TD 줄을 체크합니다 — **no match** 줄에만 체크 칸이 있습니다.
3. **Match selected** 를 누릅니다. "payments go with TD sales, refunds with TD returns."(결제는 TD 판매와, 환불은 TD 반품과)
4. "Can't match these" 가 나오면 까닭을 읽습니다 — 아무것도 저장되지 않았습니다.
5. "Please check: …" 가 나오면 경고를 읽고 "Match them anyway?" 에 OK 를 누릅니다.
6. 되돌리려면 TD 줄의 **Unlink** 를 누릅니다. "The lines go back to unmatched (the record is kept)."(줄은 짝 없음으로 돌아가고 기록은 남는다)

**알아 둘 것**
- TD 줄 하나 ↔ 결제 여럿, 또는 TD 줄 여럿 ↔ 결제 하나로 짝 지을 수 있습니다 — "not several with several."(여럿 ↔ 여럿은 안 됨)
- TD 반품과 짝이 되는 것은 카드 · 데빗 환불뿐입니다. 현금이나 e-Transfer 로 돌려준 환불은 카드 환불이 아니라 여기 나오지 않습니다.
- 계좌는 환불의 짝을 막지 않습니다. 다른 계좌에 적힌 카드 환불도 TD 반품과 짝이 됩니다.
- 짝은 날을 열 때마다 다시 셉니다. 그래서 같은 날은 언제 열어도 같은 결과입니다.

<a id="recon-close"></a>
## 대사 완료 표시
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**무엇인가**
하루를 확인했으면 완료로 표시합니다. IMS 는 그 순간 그날의 주요 숫자를 저장해 둡니다. 나중에 숫자가 바뀌면 무엇이 바뀌었는지 보여 줍니다.

**어떻게 — 완료**
1. 날을 엽니다. 맨 위 줄에 **not reconciled** 와 예 "TD 2/2 uploaded · To check 0" 이 보입니다.
2. 그날 일부가 덜 끝났으면 **Note** 에 적습니다 — 예 "Edmonton TD file comes tomorrow".
3. **Mark as reconciled** 를 누릅니다. 줄에 **reconciled** · 누가 · 언제가 나옵니다.

**나중에 숫자가 바뀌면**
- **changed since — money** — 매출 · 돈 · 카드 합계가 완료 때와 다릅니다. 표가 펼쳐집니다: **What** · **When reconciled**(완료 때) · **Now**(지금).
- **notes changed since** — 살필 것이나 TD 메모만 다릅니다(예: QuickBooks 상태 · 짝). 흐리게 보입니다 — 돈은 같습니다.
- "to mark the new numbers, Reopen then Mark as reconciled again"(새 숫자로 완료하려면 Reopen 뒤 다시 Mark).

**어떻게 — 다시 열기**
1. **Reopen…** 을 누릅니다.
2. 까닭을 적습니다. 비우면 "A reason is needed — nothing was changed."
3. 그날을 확인하고 **Mark as reconciled** 를 다시 누릅니다.

**알아 둘 것**
- 한 날은 한 번 완료됩니다. 새 숫자를 저장하려면 **Reopen…** → **Mark as reconciled**.
- 경고가 있거나 TD 파일이 빠져도 완료는 막히지 않습니다 — 메모에 적습니다.
- 오늘도 완료할 수 있습니다. 뒤에 들어온 결제는 "changed since" 로 보입니다.
- **Earlier reconciliations of this day** 에 지난 완료 · 다시 열기가 모두 남습니다: 누가 · 언제 · 메모 · 까닭 · 그때 받은 돈.

<a id="recon-days"></a>
## Days 탭
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**보이는 것**
하루에 한 줄, 새 날 먼저 — 처음에는 최근 60 일.

| 카드 | 뜻 |
|---|---|
| **Reconciled** | 보이는 날 가운데 완료한 날 |
| **Changed since reconciled** | "open the day to see what moved"(날을 열어 무엇이 바뀌었는지 본다) |
| **Not reconciled yet** | 아직 완료 안 한 "days with invoices or payments"(인보이스나 결제가 있는 날) |

줄마다: **Day** · **Status**(**reconciled** · **changed since** · **open**) · **Net sales** · **Money received** · **TD − IMS** · **Not in TD** · **To check** · **Reconciled** · **Note**.

**어떻게**
1. 두 날짜를 정하고 **Show** 를 누릅니다 — 93 일까지.
2. 날을 누르면 그날이 열립니다.
3. **CSV** 는 보이는 줄을 내려받습니다.

**알아 둘 것**
- "numbers are as of now" — 줄의 숫자는 완료 때 값이 아니라 지금 값입니다.
- ""Not in TD" and "TD − IMS" count only branches whose TD file is uploaded."(이 두 칸은 TD 파일을 올린 지점만 센다)

<!-- rulings: 1511, 1587, 1588, 1589, 1590, 1591, 1592, 1593, 1594, 1595, 1596, 1597, 1598, 1599, 1605, 1606, 1607, 1612, 1614, 1615, 1616, 1617, 1618, 1733, 1734, 1735 -->
