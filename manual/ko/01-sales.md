# 1. 판매

<!-- sections 1-21 written (manual-1a ~ 1d) · sections follow the order of the work, not the order of the screens -->
<!-- out of this chapter: Discount Rules and Issue coupons -> chapter 7 Settings · Park -> chapter 5 POS · Action Centre -> chapter 6 · counter orders (Hand over — ship and invoice…) stay in this chapter -->

<a id="sales-customers"></a>
## 고객 찾기 · 더하기
<!-- screen: customers.html · BUILD 2026-12-07 · cs sp v1 · dk1 -->
<!-- who: sales, office -->

**무엇인가**
**Customers** 화면(**Sales ▾** › **Customers**)에 모든 고객이 있습니다: 이름, 가격 조건, 주소, 연락처, 매장, 주문 이력.

**언제**
새 오더 전에, 고객이 바뀐 것을 알려 올 때, 새 고객이 처음 살 때.

**고객 찾는 법**
1. **Customers** 를 엽니다. **Search name, email, phone, city, postal code** 에 적습니다 — 이름 · 표시 이름 · 세금 번호의 일부, 연락처의 이메일 · 이름 · 전화, 주소(거리 · 도시 · 우편번호). 연락처 · 주소는 두 글자부터 찾습니다. 전화번호는 저장된 꼴 그대로 적습니다. 무엇으로 찾았는지 이름 아래에 작게 보입니다.
2. **Active only**(활성만)는 처음에 체크돼 있습니다. 꺼진 고객도 보려면 체크를 풉니다.
3. **New — not reviewed** 를 체크하면 매니저가 아직 확인하지 않은 새 고객만 보입니다. [Action Centre](06-action-centre.md#action-new-customers) 에도 나옵니다.
4. 받을 돈이 큰 고객부터 보려면 **Sort** 를 고릅니다: **Open A/R — largest first**(받을 돈 큰 순) · **Overdue — latest first**(가장 오래 늦은 순) · **Credit / on account — largest first**(크레딧 · 받아 둔 돈 큰 순). 열 제목을 눌러도 됩니다. 이 정렬은 그 칸에 값이 있는 고객만 보여 줍니다.
5. 고객을 누릅니다. **Price tier**(가격 등급) · **Discount %**(할인) · **Price list**(가격표) · **Payment term**(결제 조건) · **Currency**(통화) · **Bill to**(청구처) · **Default warehouse**(기본 창고) · **Tax rule**(세금 규칙), **Stores** 카드, **Order history**(주문 이력), **Addresses**(주소), **Contacts**(연락처)가 보입니다.

넓은 목록의 **↓ Export…** 는 필터에 맞는 고객을 내가 고른 칸으로 내려받습니다 — [↓ Export…](00-getting-started.md#start-search-filter).

**고객 더하는 법**
1. **+ New customer** 를 누릅니다.
2. **Name \*** 을 적습니다(꼭 적어야 하는 칸은 이것 하나). 알면 **Default warehouse** · **Tax number** · **Tags** · **Note** 도 적습니다.
3. 청구 주소를 적습니다. **Shipping address is the same**(배송 주소가 같다)을 체크한 채 두거나, 풀고 배송 주소를 적습니다.
4. 연락처를 적습니다: **Name** · **Phone** · **Email** 등. **Marketing email** 은 **Unknown** · **Opt in** · **Opt out** 중 고객이 말한 대로 고릅니다.
5. **Create** 를 누릅니다.
6. ⚠ 줄이 나오면 읽습니다. 예: "1 active customer(s) already have the name …" 은 같은 이름의 고객을 보여 줍니다. 정말 다른 고객이면 **Confirm and save** 를 누릅니다. 같은 고객이면 **Cancel** 을 누르고 있는 고객을 씁니다.
7. ✕ 줄은 아무것도 저장되지 않았다는 뜻입니다. 적힌 대로 고친 뒤 **Save** 를 다시 누릅니다.

**고객 고치는 법**
1. 고객을 열고 **Edit** 를 누르면 이름 · 메모 · 세금 번호 · 기본 창고를 바꿀 수 있습니다.
2. **Addresses** · **Contacts** 에서 **+ Add** 를 누르거나, 줄의 **Edit** · **Make default**(기본으로) · **Remove** 를 누릅니다.
3. 배송 · 사업장 주소에는 **Delivery to**(**Auto** · **Business** · **Home (residential)**) · **Tailgate (no loading dock)**(리프트 게이트) · **Inside delivery**(안까지 배달)를 정합니다. "These go into freight quotes for this address automatically. Staff can still change them on a quote."(이 주소의 운임 견적에 저절로 들어간다 · 견적 때 직원이 바꿀 수 있다)
4. **Default carrier** › **Change**: "New orders for this customer start with this carrier. Freight quotes pick this carrier's cheapest rate first."(새 오더는 이 운송사로 시작 · 운임 견적은 이 운송사의 가장 싼 요율을 먼저 고른다)
5. **Carriers to avoid** › **Change**: 이 고객이 원하지 않는 운송사를 체크합니다. "Their freight quotes are greyed out and cannot be picked — in the warehouse and at Ship & invoice."(그 운송사 견적은 회색 · 고를 수 없다 — 창고에서도 Ship & invoice 에서도)

**master 권한이 있는 사람**
- 새 고객은 기본 조건으로 시작합니다: Wholesale · 0% · C.B.S · CAD. master 권한이 있는 사람이 **Edit** 에서 바꿉니다(가격 등급 · 할인 · 결제 조건 · 통화 · 계정).
- **Reviewed** › **Mark reviewed** 를 누르면 "new — not reviewed by a manager" 표시가 사라집니다.
- **Bill to** › **Change** 는 이 고객의 인보이스를 다른 고객에게 보내게 합니다.
- **Price list** › **Change** 는 고객에 가격표(SKU 마다 합의한 가격)를 붙이거나 뗍니다 — **None — use tier prices**. 그 줄에 가격표 이름이, 없으면 **none — tier prices** 가 보입니다. [가격표](07-settings.md#set-price-lists)를 보세요.
- **Set parent** 는 이 고객을 본사의 매장으로 만듭니다. 본사에서 **+ Add store** 를 누르면 **Add a store to …** 창이 열립니다: 매장을 고르고, 본사에 청구하려면 **Send its invoices to …** 를 체크한 채 두고, **Add store** 를 누릅니다. **Detach** 는 매장을 떼어 냅니다.
- **Deactivate** 는 고객을 끕니다. **Activate** 는 다시 켭니다.
- **Other store** › **Link…** 를 누르면 **Same person on the other store — …** 창이 열립니다. "Pick this person's customer on the other web store (an AONE customer for a wholesale customer, or the other way round)."(다른 웹 숍의 이 사람 고객을 고른다 · 도매 고객이면 AONE 고객, 거꾸로도) IMS 가 두 고객과 가격 등급, 이메일 · 전화 · 이름이 같은지(✓ · ✗)를 보여 줍니다. 하나도 같지 않으면 경고합니다: "Nothing matches between the two — make sure it really is the same person."(같은 것이 없다 · 정말 같은 사람인지 확인) **Link** 를 누릅니다.
- **Other store** › **Unlink** 는 표시를 뗍니다: "They stay two separate customers — only the "same person" mark goes."(두 고객은 그대로 · 「같은 사람」 표시만 없어진다)

**매니저 이상**
- **Backorder emails**: **Turn on** / **Turn off** — 백오더 물건을 보낼 수 있게 되면 고객에게 메일이 가는지
- **Final invoice emails**: **Make automatic** / **Make manual** — 인보이스가 발행될 때 PDF 가 저절로 메일로 가는지

**알아 둘 것**
- 본사의 **Split invoice by store** 가 켜져 있으면, 여러 매장이 함께 나갈 때 매장마다 인보이스가 따로 나옵니다. 누구에게 청구하는지는 바뀌지 않습니다.
- 연락처의 **Include in email** 이 문서 메일(인보이스 · PROFORMA · 판매 오더 · 크레딧 노트)을 받을 사람을 정합니다. 켜진 연락처는 모두 받습니다 — 청구처 고객과 그 문서의 매장 둘 다. 켜진 연락처가 하나도 없으면 기본 연락처로 갑니다.
- 본사로 청구되는 매장: 매장 연락처는 매장 이름으로 시작하는 메일을 따로 받고, 본사 연락처는 본사 이름으로 시작하는 메일을 받습니다. 양쪽에 다 있는 주소는 한 통만 받습니다 — 본사 쪽. [인쇄와 메일](#sales-print-email)을 보세요.
- **Order history** 에는 IMS 오더와 IMS 이전 오더가 2022 년 2 월부터 함께 보입니다 — 이 고객 이름으로 된 오더만. 2025 년 11 월 이전 오더는 고객 이름이 정확히 맞은 것만 보입니다. 본사에는 매장 오더가 보이지 않습니다: **Stores** 카드에서 매장을 엽니다.
- 넓은 목록의 **Open A/R**(열린 인보이스에 남은 돈) · **Overdue**(그중 기한이 지난 몫)는 청구받는 고객 기준입니다. 본사로 청구되는 매장은 **billed to head office** 로 보입니다 — 본사를 봅니다. **Credit** · **On account** 는 그 고객 자신의 값입니다.
- **On account**(받아 둔 돈)는 고객이 이미 냈지만 어느 인보이스에도 안 붙은 돈입니다: 더 낸 돈(오버페이), 미리 낸 돈(선결제), IMS 이전부터 받아 둔 돈(IMS 이전의 크레딧 · 반품 크레딧 포함). **Credit** 은 IMS 에서 발행한 크레딧 노트 중 아직 안 쓴 몫입니다. 둘 다 다음 인보이스가 발행될 때 저절로 붙습니다.
- 고객 상세의 **Balance** 카드는 통화마다 **Open invoices** · **Open A/R** · **Overdue** · **Credit owed** · **Money on account** · **Held for orders** · **Available to use**(받아 둔 돈 + 크레딧 − 오더에 잡아 둔 돈)와 기한 지난 인보이스를 보여 줍니다. 기한 지난 인보이스가 있으면 머리에 칩이 보입니다. 다른 고객에게 청구되는 고객은 그렇게 적혀 있습니다 — 잔액은 그쪽에 있습니다.
- 통화가 섞여 있으면 목록은 숫자를 그대로 더합니다 — 환산하지 않습니다.
- **Other store**(다른 숍) 줄은 "The same person's customer on the other web store (aonebeauty.com ↔ asung.ca)."(같은 사람의 다른 웹 숍 고객)를 보여 줍니다 — 이름 · 가격 등급 · 이은 길("linked by hand" 손으로 · "linked when the web order's customer was created" 웹 오더 고객을 만들 때 · "linked when the sign-up was approved" 가입 승인 때)과 누가 · 언제. 이름을 누르면 그 고객이 열립니다. "Shown only — prices, balances and payment terms stay separate."(보이기만 · 가격 · 잔액 · 결제 조건은 따로) 숍마다 오더는 그 숍의 자기 고객으로 갑니다.
- 한 고객은 한 고객하고만 이을 수 있습니다. 같은 숍 쪽 고객 둘은 이을 수 없습니다 — 두 숍의 한 사람이 아니라 중복입니다. 꺼진 고객 · 다른 고객으로 합쳐진 고객도 이을 수 없습니다.
- **Display name**(표시 이름)은 QuickBooks 의 고객 이름으로도 쓰입니다 — QuickBooks 가 보내는 문서에서 고객이 볼 수 있습니다. 비어 있으면 이름(Name)을 씁니다. 화면 글: "Also used as this customer's name in QuickBooks, so customers may see it. If QuickBooks already has another customer with the same name, put a different name here (e.g. add the city), then Retry the send."(QuickBooks 에 같은 이름의 다른 고객이 있으면 여기에 다른 이름을 — 예: 도시를 붙여 — 넣고 다시 보낸다) 콜론 · 탭 · 줄바꿈은 넣지 마세요 — QuickBooks 가 거부합니다.

**조심할 것**
- **Bill to** 를 바꾸면 새 오더만 따라갑니다. "Orders already created keep the bill-to they were made with."(이미 만든 오더는 그대로)
- 꺼진 고객에게는 새 오더를 만들 수 없습니다.

<a id="sales-new-order"></a>
## 새 판매 오더
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; ims-overdue.js · BUILD 2026-10-26 · overdue v1 -->
<!-- who: sales -->

**무엇인가**
판매 오더는 **Draft**(초안)로 시작합니다. 초안에서는 무엇이든 바꿀 수 있습니다. 창고에 재고가 아직 확보되지 않습니다.

**언제**
고객이 전화 · 이메일 · 직접 와서 주문할 때.

**어떻게**
1. **Sales ▾** › **Sales Orders** 를 열고 **+ New sales order**(또는 좁은 목록 위의 **+ New**)를 누릅니다.
2. **Search customer by name** 에 고객 이름을 적고 고객을 누릅니다. 활성 고객만 나옵니다.
3. **Channel**(아래 참고)과 **Warehouse** 를 고릅니다. 창고는 고객의 기본 창고로 시작합니다.
4. **Create** 를 누릅니다. 초안이 번호와 함께 열립니다. 예: `SO-99001`
5. 그 고객에게 기한이 지난 인보이스가 있으면 **Overdue invoices**(연체 인보이스) 창이 먼저 열립니다. 인보이스마다 **Invoice** · **Due**(기한) · **Days overdue**(지난 날) · **Still owed**(남은 돈)와, 받아 두었지만 아직 쓰지 않은 돈 · 크레딧이 나옵니다. "This does not stop the order. It is a reminder to ask about payment."(오더를 막지 않는다 — 결제를 물어보라는 알림) **OK** 를 눌러 닫습니다.
6. **Create** 뒤에 ⚠ 글이 나오면 읽습니다 — 예: 고객에게 배송 주소가 없다.

**Channel 세 가지**
- **Warehouse** — 창고에서 픽 · 팩합니다. 대부분의 오더
- **Counter** — 매장 카운터에서 건넵니다. 매니저 이상: 여기서 **Counter** 를 고르고, 초안을 **Confirm** 한 뒤, 고객이 물건을 가져갈 때 **Hand over — ship and invoice…** 를 누릅니다.
- **Service** — 물건 없이 서비스만 청구합니다(예: 준비 작업). 라인은 **Add a service** 로 넣습니다 — [라인 넣기](#sales-add-lines)

**초안 윗부분**
"Tax, price tier, discount and addresses are copied from the customer. You can change them on the draft."(세금 · 가격 등급 · 할인 · 주소는 고객에게서 복사되고, 초안에서 바꿀 수 있다)
- **Warehouse** · **Order date** · **Required by** · **Reference**(고객의 PO 번호) · **Payment term** · **Price tier** · **Customer discount %** · **Order discount %** · **Coupon** · **Carrier** · **Tax rule** · **Comments** · **Shipping notes** — 값을 누르면 바꿀 수 있습니다.
- **More ▾** › **Ship to…** 는 이 오더의 배송 주소만 바꿉니다. **Saved address** 에 고객의 주소가 나옵니다 — 하나를 고르면 칸이 채워지고, 필요한 것을 고친 뒤 **Save** 를 누릅니다.
- 창고가 Finalize 한 뒤에는 Ship & invoice 창에서 배송지를 바꿉니다 — [팩된 오더의 배송지 바꾸기](#sales-change-ship-to)
- **Tax rule** 은 **Auto — from ship-to province**(배송지 주에서 자동)로 시작합니다.

**조심할 것**
- **Overdue invoices** 는 기한이 지난 인보이스만 셉니다. 기한 전이거나 기한이 없는 인보이스로는 열리지 않습니다. 인보이스를 갚는 고객을 봅니다 — 오더 고객의 인보이스가 다른 고객에게 가면 창에 "This customer is billed to …"(이 고객의 청구처는 …)가 나옵니다. 계산대에서도 같은 창이 열립니다([판매 찍기](05-pos.md#pos-sale)).
- 열린 오더의 머리에는 인보이스를 갚는 고객의 **Open invoices**(열린 인보이스) · **Overdue**(기한 지남) 칩이 이 오더 통화로 건수 · 금액과 함께 보입니다 — 계산대와 같은 수입니다. 오더를 막지 않습니다. 누르면 그 고객의 **Balance** 카드가 열립니다.
- **Ship to…** 에서 주나 나라를 바꾸면 새 주소로 세금 규칙을 다시 고릅니다. 손으로 정한 세금 규칙은 풀립니다.
- **Order date** 가 어느 딜과 쿠폰이 맞는지를 정합니다. 고객이 정말 다른 날 주문했을 때만 바꿉니다.

<a id="sales-add-lines"></a>
## 라인 넣기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**무엇인가**
라인은 오더에 담긴 제품입니다. 하나씩 고르거나, 스프레드시트에서 여러 라인을 한 번에 붙여 넣을 수 있습니다.

**어떻게 — 목록에서 고르기**
1. 초안에서 **Add lines** 를 누릅니다.
2. SKU · 제품 이름 · 바코드를 적습니다. 원하는 제품을 누르면 아래 목록으로 옮겨집니다.
3. 제품마다 **Qty**(수량)를 적습니다.
4. 무상 라인은 **Free?** 에서 까닭을 고릅니다(**sample** · **promotion** · **replacement** · **other**). **other** 는 **Reason (internal) — required**(사내 까닭)를 적어야 합니다. 인쇄되지 않습니다.
5. 그 라인에 대해 고객에게 할 말이 있으면 **Note to customer** 에 적습니다. 오더와 인보이스에 찍힙니다.
6. **Check** 로 결과를 미리 보고 **Add lines** 를 누릅니다.
- 매니저 이상: **Include sets (cases · packs)** 를 체크하면 케이스 · 팩 SKU 가 보입니다. 없으면 케이스는 낱개 SKU × 케이스 안 개수로 팝니다.

**어떻게 — 스프레드시트에서 붙여 넣기**
1. **Paste lines** 를 누릅니다.
2. 한 줄에 제품 하나씩 붙여 넣습니다: SKU, 수량, 원하면 가격. 스프레드시트에서 복사한 칸은 그대로 됩니다. 칸 사이를 쉼표로 적으면 가격에 천 단위 쉼표를 쓰지 않습니다(1250.00 · 1,250.00 아님).
3. **Check** 를 누릅니다. 줄마다 **Verdict**(판정)가 나옵니다: **ok** · **merged into the existing line**(있는 라인에 합침) · **not found** · **inactive product** · **no price — confirming is blocked until it gets one**(가격이 없어 확정이 막힘) 등
4. ok 가 아닌 줄을 고치고 **Check** 를 다시 누른 뒤 **Add lines** 를 누릅니다.

**어떻게 — 라인에 고객 메모 달기**
1. 오더에서 그 라인의 **+ note** 를 누릅니다(고칠 때는 **✎ note**).
2. "Note to the customer — printed on the order and invoice (one line, up to 500 characters). Leave it empty to remove the note."(고객 메모 — 오더와 인보이스에 찍힘 · 한 줄 · 500 자까지 · 비우면 지움) 에 적고 OK 를 누릅니다.
3. 메모는 제품 아래 ✉ 와 함께 보입니다. 직원용 메모는 "Internal:" 로 보이고 인쇄되지 않습니다.
- Shopify 에서 온 오더에도, 확정 · 인보이스 뒤에도 됩니다. 취소된 오더와 콤보 구성품에는 안 됩니다.
- 인보이스는 인쇄하는 때의 메모를 찍습니다.

**가격**
- 가격을 안 적은 라인은 평소 가격을 받습니다: 가격 등급, 그리고 가장 큰 할인([할인 · 딜 · 추가 요금](#sales-discounts-deals))
- 직접 적은 가격은 고정됩니다. 오더 할인과 쿠폰이 그 라인에는 걸리지 않습니다.
- 손 가격 라인은 **Disc %** 아래에 정가와의 차이가 보입니다. 예: "−25.1% vs list" — 보이기만 합니다.
- 손 가격 라인에 **Disc %** 를 적지 마세요 — IMS 가 정가에서 할인을 다시 셈해 손 가격이 사라집니다. 더 깎아 줄 때는 마지막 **Unit** 가격을 적거나 딜을 씁니다.
- **Lines** 표에서 **Qty** · **Disc %** · **Unit** 을 칸에서 바꿉니다. **↺** 는 시스템 가격으로 되돌립니다. **✕** 는 라인을 지웁니다.
- **Price from** 은 가격이 어디서 왔는지 알려 줍니다: **customer** · **deal · …** · **set discount** · **discount by hand** · **price set by hand** · **free · …**. 손으로 정한 가격 옆에는 누가 언제 정했는지 보입니다. 예: "by Staff C"
- 수량 아래 **available** 은 이 창고에 지금 남은 수량이고, 옆에 다른 창고 수가 함께 보입니다(예 "available 3 · ED 4"). 이 창고 수가 수량보다 적으면 빨갛게 보입니다([재고 찾기](03-inventory.md#stock-availability)).
- 확정된 오더에서는 **free now** 로 보입니다(예 "free now TO 0 · ED 4"): 이 오더 것까지 모든 예약을 뺀 남은 재고. 색은 아직 기다리는 줄(백오더 · 프리오더)에만 — 그만큼 남아 있으면 초록.

**Clear lines…**
**More ▾** › **Clear lines…**(구분선 아래)는 초안의 모든 라인을 한 번에 지웁니다. 창이 몇 라인이 지워지는지 알려 줍니다. 비용 라인은 남고, 쿠폰도 남아서 라인이 다시 들어오면 다시 걸립니다. **Remove … lines** 를 누르면 지웁니다.

**서비스 오더**
**Service** 초안에서 **Add a service** 를 누릅니다. **Service** 를 고르고 **Quantity** · **Unit price** 를 적고, 원하면 **Description** 을 적은 뒤 **Save** 를 누릅니다. **Amount** 는 수량 × 단가입니다.

**조심할 것**
- "same SKU at another price — change that line instead": 이미 있는 라인을 고칩니다.
- 콤보는 콤보 라인에서 바꾸거나 지웁니다. 그 아래 구성품 라인이 따라갑니다.
- 웹 오더에는 **Clear lines…** 가 없습니다.

<a id="sales-discounts-deals"></a>
## 할인 · 딜 · 추가 요금
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**무엇인가**
IMS 가 할인을 스스로 셉니다. 두 층입니다.
1. **라인 층.** 라인마다 할인이 **하나**만 걸립니다: 고객 할인 · 그 제품의 딜 · 세트 할인 중 가장 큰 것. **더하지 않습니다.**
2. **오더 층.** 오더 전체에 오더 할인이 **하나** 걸립니다: 오더 할인 규칙과 쿠폰 중 큰 것. 라인 층 **위에 한 번 더** 걸립니다.

**예**
Customer A 의 고객 할인은 10% 입니다. 딜이 제품 X 에 15% 를 줍니다. X 의 정가는 $20.00 입니다.
- 라인은 15% 를 받습니다 — 25% 가 아니라 큰 쪽입니다. **Unit** = $17.00 · **Price from** 은 **deal · …**
- 쿠폰이 오더에 5% 를 줍니다. 5% 는 라인 할인 뒤에 빠집니다: **Net unit** = $16.15

**손으로 정한 할인**
- 라인의 **Disc %** 에 % 를 적으면 손으로 정한 할인이 됩니다. 칸을 비우면 시스템 할인으로 돌아갑니다.
- 가격이나 할인을 손으로 정한 라인에는 오더 할인이 걸리지 않습니다. **Net unit** 이 그렇게 알려 줍니다.
- **Order discount %** 에 % 를 적으면 손으로 정한 오더 할인이 됩니다. 규칙과 쿠폰보다 앞섭니다. 나중에 규칙이 더 많이 주게 되면 "A discount rule now gives more than the order discount % set by hand — clear Order discount % to go back to the rules." 가 나옵니다.

**Reprice**
1. **More ▾** › **Reprice** 를 누르면 시스템 라인을 오늘 규칙으로 다시 계산합니다 — 오더 날짜 · 등급 · 고객 할인 · 딜
2. 손으로 정한 가격이나 할인 라인은 그대로 둡니다.
3. 오더를 만든 뒤 딜이 바뀌면 단추가 **More ▾** 밖 앞쪽에 **Reprice ●** 로 보입니다. 목록 필터 **Draft — reprice suggested** 로 그런 오더를 찾습니다.

**추가 요금(Surcharge)**
추가 요금(예: 미국 관세)은 가격 위에 개당 붙고, 인보이스에 따로 한 라인으로 나옵니다.
1. 라인의 **Surcharge** 칸에서 **+** 를 누르거나, 여러 라인을 체크하고 **More ▾** › **Set surcharge…** 를 누릅니다.
2. **Name** 을 적고 **Charge as** 에서 **% of the unit price**(단가의 %) 또는 **$ per unit**(개당 $)을 고르고 금액을 적습니다.
3. **Save on picked lines** 를 누릅니다. **Clear on picked lines** 는 떼어 냅니다.

**조심할 것**
- 추가 요금은 오더 할인에 들어가지 않습니다. 무상 라인에는 붙일 수 없습니다.
- 오더를 나누면 오더 할인이 고객이 처음 주문한 금액 기준으로 **locked**(잠김) 됩니다. 라인을 바꾸거나 **Reprice** 를 해도 바뀌지 않습니다.
- 딜과 오더 할인 규칙은 **Discount Rules** 화면에서 만듭니다 — [할인 규칙과 딜](07-settings.md#set-deals)을 보세요.

<a id="sales-price-list"></a>
## 오더의 고객 가격표
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office -->

**무엇인가**
어떤 고객에게는 **가격표**가 있습니다: SKU 마다 그 고객과 합의한 가격입니다([가격표](07-settings.md#set-price-lists)). 그 고객의 오더에서 가격표에 있는 SKU 는 저절로 합의한 가격을 씁니다.

**오더에서**
- 가격표로 정해진 라인에는 **price list** 꼬리표가 붙습니다: "The customer's agreed price list — order discounts and coupons still apply"(고객과 합의한 가격표 — 오더 할인과 쿠폰은 그대로 걸린다)
- 제품 딜과 고객의 **Discount %** 는 그 위에 얹히지 않습니다. 오더 할인과 쿠폰은 걸립니다.
- 가격표에 없는 SKU 는 등급 가격 그대로입니다.
- 어느 날부터 정한 가격은 그날부터 셉니다: IMS 는 오더 날짜에 맞는 가격을 씁니다.

**초안은 가격표를 따라가고 — 확정한 오더는 가격을 지킵니다**
- 초안에서는 가격표 라인이 가격표를 따라갑니다: 수량을 바꾸거나 **↺** 를 누르거나 라인을 합치거나 **Reprice** 를 누르면 그때의 가격표 가격이 됩니다.
- 가격표가 바뀌거나 고객에 가격표를 붙이거나 떼면, 그 고객의 초안에 **Reprice ●** 가 보입니다.
- **Reprice** 는 등급 가격 라인을 가격표 가격으로, 가격표에서 빠진 라인은 등급 가격으로 옮깁니다. 손으로 정한 라인은 그대로 둡니다 — 그런 라인은 **Apply price list…** 로 옮깁니다.
- **Confirm** 뒤의 오더는 가격을 그대로 지킵니다. 확정한 오더에 새 가격표 가격을 쓰려면 매니저가 먼저 **Unconfirm** 으로 초안에 돌리고([오더 되돌리기](#sales-undo)) **Reprice**(**More ▾** 안 · **Reprice ●** 이면 앞쪽)를 누릅니다.

**Apply price list… — 라인을 가격표로 옮기기**
초안에 손으로 적은 가격이나 할인 라인, 또는 가격표를 붙이기 전에 넣은 라인이 이미 있을 때 씁니다.
1. 초안을 열고 **More ▾** › **Apply price list…** 를 누릅니다. 이 단추는 가격표가 있는 고객(오더의 고객이나 그 청구처)의 초안에만 보이고, 웹 오더에는 없습니다.
2. 창에 합의 가격으로 옮길 수 있는 라인이 나옵니다: 지금 무엇인지(**price set by hand** 손 가격 · **discount by hand** 손 할인 · **tier price** 등급 가격), **Unit now**(지금 단가) · **Agreed**(합의 가격) · 금액. "These lines can take the agreed price. Untick any you want to keep as they are — for example a hand price that already includes a discount."(이 라인들은 합의 가격으로 옮길 수 있다 — 그대로 둘 라인은 체크를 푼다 · 예: 이미 할인이 들어간 손 가격)
3. 그대로 둘 라인의 체크를 풀고 **Apply** 를 누릅니다. "Applied the price list to n line(s)." 가 나옵니다.
4. 옮긴 라인은 **price list** 라인이 되어 오더 할인과 쿠폰이 걸립니다.

**알아 둘 것**
- 웹 오더 라인 · 콤보 구성품 · 무상 라인 · B급 라인은 옮기지 않습니다.
- "Nothing to apply — every line of SO-99001 on the price list "…" already uses it."(옮길 것이 없다 — 이미 모두 가격표 가격)
- "This customer has no price list — set one on the customer first (Customers → Price list)."(이 고객에게 가격표가 없다 — 고객에 먼저 붙인다)
- **Reprice** 로 옮길 라인이 남지 않으면 **Apply** 가 **Reprice ●** 도 지웁니다.

<!-- SCREENSHOT: sales-price-list-1 · 라인을 체크한 Apply price list 창 -->

<a id="sales-coupons"></a>
## 쿠폰 쓰기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**무엇인가**
쿠폰은 오더 할인을 주는 코드입니다. 쿠폰 하나는 고객 한 명의 것입니다.

**어떻게**
1. 초안의 **Coupon** 칸에 코드를 적고 **Apply** 를 누릅니다.
2. IMS 가 코드와 함께 **applied · …%**(적용됨) 또는 **not used**(안 쓰임)와 까닭을 보여 줍니다.
3. 다른 코드를 쓰려면 적고 **Replace** 를 누릅니다.
4. 쿠폰을 떼려면 옆의 **✕** 를 누릅니다. 고객은 그 쿠폰을 다른 오더에 쓸 수 있습니다.

**쿠폰이 안 쓰이는 까닭**

| IMS 의 글 | 할 일 |
|---|---|
| the order already gets a bigger discount | 할 것 없음 — 큰 할인이 이깁니다 |
| the order is below the minimum amount of the coupon's deal | 라인을 더하거나 그대로 둡니다 |
| the order discount % was set by hand | 쿠폰을 쓰려면 **Order discount %** 를 비웁니다 |
| it belongs to another customer | 고객을 확인합니다 |
| it was already used on another order | 두 번 쓸 수 없습니다 |
| it expired before the order date | 오더 날짜가 쿠폰 마지막 날보다 뒤입니다 |
| it was voided · its deal is switched off · its deal no longer takes coupons | 매니저에게 묻습니다 |

**알아 둘 것**
- **Order date** 가 쿠폰 마지막 날 이전이면 쿠폰이 맞습니다 — 확정이 늦어져도 됩니다.
- 쿠폰은 오더를 확정할 때 쓴 것이 됩니다. 그 오더가 취소되거나 초안으로 돌아가면 다시 쓸 수 있습니다.
- 확정할 때 쿠폰이 안 쓰이고 있으면 IMS 가 오더에서 떼고, 고객은 쿠폰을 그대로 가집니다.

**조심할 것**
- 쿠폰은 **Discount Rules** 화면에서 만듭니다 — [쿠폰](07-settings.md#set-coupons)을 보세요.
<a id="sales-confirm"></a>
## 오더 확정
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, manager -->

**무엇인가**
확정하면 초안이 진짜 오더가 됩니다. 그 순간 IMS 는:
- 오더 창고에서 재고를 확보하고,
- 가격과 할인을 고정하고,
- 쿠폰을 쓴 것으로 하고,
- 확보하지 못한 것을 따로 새 오더로 옮깁니다 — **백오더** 오더나 **프리오더** 오더

**언제**
고객의 주문이 확정됐을 때.

**어떻게 — 매니저 이상**
1. 초안에서 **Confirm…** 을 누릅니다. **Confirm SO-99001 — preview**(미리 보기) 창이 열립니다. 아직 아무것도 저장되지 않습니다.
2. 라인마다 **Ordered**(주문) · **Result**(결과) · **Reserved**(확보) · **Backorder** · **Preorder** 를 읽습니다.
3. 프리오더로 기다려야 할 라인은 **Preorder?** 를 체크합니다 — 재고가 오면 보내겠다는 약속입니다.
4. 오더가 기다려야 하면 **Confirm on hold — do not reserve stock for the whole order**(보류로 확정 — 오더 전체 재고를 확보하지 않음)를 체크합니다([보류](#sales-release)).
5. **Confirm** 을 누릅니다. 알릴 것이 없으면 창이 저절로 닫힙니다. 있으면 "Confirmed — check the result above, then Close." 가 나옵니다.

**Result 의 단어**

| Result | 뜻 |
|---|---|
| Reserved | 라인 전체가 확보됐다 |
| Partly reserved | 라인 일부가 확보됐다 · 나머지는 백오더 오더로 간다 |
| Backordered | 하나도 확보하지 못했다 · 라인이 백오더 오더로 간다 |
| Preorder | 라인이 프리오더 오더로 간다 |
| On hold | 보류로 확정했다 · 아무것도 확보하지 않았다 |

**예**
Customer A 의 SO-99001 이 제품 X 를 30 주문했습니다. 창고에 남은 것은 18 입니다.
- **Reserved** 18 · **Backorder** 12
- 창에 "Split off: SO-99001a backorder (1 line)"(나뉨) 이 나옵니다.
- SO-99001 은 18 을 가지고 창고로 갈 수 있습니다. SO-99001a 는 12 를 가지고 **Backorders** 화면에서 기다립니다.

**알아 둘 것**
- **이어받기.** 새 오더를 확정하면, 같은 고객 · 같은 제품의 예전 열린 백오더를 오래된 것부터 닫습니다. 창의 "Backorders taken over from earlier orders" 아래에 보입니다. 그 수요는 이제 새 오더가 가집니다.
- 가격이 **없는** 라인이 있으면 확정이 막힙니다. 먼저 가격을 넣습니다.
- 매니저가 아닌 직원에게는 **Confirm…** 이 보이지 않습니다. 매니저에게 확정을 부탁합니다.
- **Counter 오더** — 매니저 이상: counter 초안에서 **Confirm** 을 누릅니다. "Every line is reserved as it is — counter orders never split or backorder."(모든 라인을 그대로 확보 · counter 오더는 나뉘지도 백오더가 되지도 않는다)
- **서비스 오더** — 판매 오더를 다루는 사람이면 누구나 서비스 초안에서 **Confirm** 을 누릅니다. 인보이스는 그 뒤 **Invoice…** 로 냅니다([Ship & invoice](#sales-ship-invoice)).

<!-- SCREENSHOT: sales-confirm-1 · Confirm 미리 보기 창: Reserved · Backorder · Preorder 칸과 "Split off" 줄 -->

<a id="sales-release"></a>
## 창고로 보내기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office -->

**무엇인가**
**Release to WMS** 는 확정된 오더를 창고로 보냅니다. 창고 매니저의 **Split & Waves** 화면에 나타납니다([오더를 묶음과 웨이브로 나누기](04-wms.md#wms-waves)). 상태가 **Released to WMS** 가 되고, 픽을 시작하면 **Working** 이 됩니다.

**어떻게**
1. 확정된 Warehouse 오더를 엽니다.
2. **Release to WMS** 를 누릅니다. 묻는 창이 없습니다 — **Recall from WMS** 로 되돌릴 수 있습니다([오더 되돌리기](#sales-undo)).

**단추가 회색일 때**
단추에 마우스를 대면 까닭이 나옵니다.
- "Release the hold first — an order on hold cannot go to the warehouse"(보류를 먼저 풀어라)
- "Proceed or clear the backorder / preorder lines first"(백오더 · 프리오더 라인을 먼저 진행하거나 정리하라) — 백오더 · 프리오더 오더는 재고가 확보된 뒤에만 창고로 갑니다([백오더](#sales-backorders)).

**보류(Hold) — 매니저 이상**
보류는 오더가 확보한 재고를 다른 오더에 풀어 주고, 오더는 기다리게 합니다.
1. 재고가 확보된 확정 오더에서 **More ▾** › **Hold** 를 누릅니다.
2. "Put SO-99001 on hold? Reserved stock is released for other orders; the lines stay on the order. Release the hold later to reserve again." 에 OK 를 누릅니다.
3. 보류를 끝내려면 **Release hold** 를 누릅니다. 재고가 되는 만큼 다시 확보합니다. **Hold released — SO-99001** 창이 결과를 보여 줍니다. 모자란 것은 백오더 오더가 됩니다.

**조심할 것**
- 보류는 늘 오더 전체입니다. 라인 하나만 보류할 수 없습니다.
- **Release hold** 뒤에는 전보다 덜 확보될 수 있습니다 — 그사이 다른 오더가 재고를 가져갔을 수 있습니다.

<!-- SCREENSHOT: sales-release-1 · 확정 오더 · 회색 Release to WMS 와 까닭 글 -->

<a id="sales-undo"></a>
## 오더 되돌리기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office, manager -->

**무엇인가**
한 번에 한 단계씩 되돌립니다: 창고에서 **Confirmed** 로, **Confirmed** 에서 **Draft** 로.
이 절의 단추는 **More ▾** 의 구분선 아래에 있습니다([목록과 상세](00-getting-started.md#start-list-detail)).

**Recall from WMS**
1. **Released to WMS** 인 오더에서 **More ▾** › **Recall from WMS** 를 누릅니다.
2. "Recall SO-99001 from the warehouse? It goes back to Confirmed and leaves the WMS Split screen." 에 OK 를 누릅니다.
- 창고가 일을 시작하면(**Working**) 단추가 회색입니다: "The warehouse is working on it — ask the warehouse manager to send it back first"(창고 매니저에게 먼저 돌려 달라고 하라 · [WMS Admin](04-wms.md#wms-admin))

**Delete draft**
1. 초안에서 **More ▾** › **Delete draft** 를 누릅니다.
2. "Delete draft SO-99001? It has never been confirmed, so it disappears — the number is not reused." 에 OK 를 누릅니다.
- 한 번도 확정하지 않은 초안만 지울 수 있습니다. 한 번 확정했다가 Unconfirm 으로 돌아온 초안에는 **Delete draft** 가 없습니다 — 매니저가 **Cancel order…** 로 취소해 기록에 남깁니다([오더 취소](#sales-cancel)).

**Unconfirm — manager 이상**
- manager 는 Staff 에서 그 사람에게 Location 을 체크한 창고의 오더만 풀 수 있습니다(체크가 없으면 모든 창고). supervisor · admin 은 모든 오더를 풀 수 있습니다.
- 다른 창고 오더면: "Order SO-99001 is in (its location) — you can unconfirm only orders of your locations (ask a supervisor) — nothing was saved"
1. IMS 안에 있는 확정 오더에서 **More ▾** › **Unconfirm** 을 누릅니다.
2. "Unconfirm SO-99001? Reserved stock is released and split-off backorder/preorder orders come back into this one (manager — orders of your locations)." 에 OK 를 누릅니다.
3. 오더가 다시 초안이 됩니다. 그 확정 때 나뉜 백오더 · 프리오더 오더(예: SO-99001a)가 이 오더 안으로 돌아옵니다. 이 오더가 예전 오더에서 이어받았던 백오더 라인은 다시 열리고, IMS 가 몇 라인인지 알려 줍니다.
- 이 오더가 쓴 쿠폰은 다시 쓸 수 있습니다.
- 확정된 서비스 오더도 같은 방법으로 초안으로 돌아갑니다.

**Unconfirm 이 거절할 때**

| IMS 의 글(줄임) | 할 일 |
|---|---|
| only a confirmed order still in IMS can be unconfirmed (if it went to the warehouse, roll it back in WMS first) | Recall 하거나, 창고에 먼저 되돌려 달라고 합니다 |
| was itself split off at confirmation — unconfirm the original order … instead | 원래 오더를 Unconfirm 합니다(SO-99001a 가 아니라 SO-99001) |
| has a hand-made split order … (cancel or merge it first) | 손으로 나눈 오더를 먼저 정리합니다 |
| was split again after confirmation | Unconfirm 은 확정 때 나뉜 것만 되돌립니다 |
| Split order … was changed after the split | 더는 할 수 없습니다 — 오더를 취소하거나 고칩니다 |

**Counter 오더 — 매니저 이상**
**More ▾** › **Reopen as draft** 를 누릅니다. "Reserved stock is released."(확보한 재고가 풀린다)

**조심할 것**
- 오더를 아주 닫으려면 [오더 취소](#sales-cancel)를 봅니다.

<a id="sales-divide-merge"></a>
## 오더 나누기 · 합치기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office -->

**나누기(Divide) — 매니저 이상**
오더 일부를 따로 보내야 할 때 씁니다 — 예: Customer A 가 30 박스 중 10 박스는 지금, 나머지는 다음 주에 받고 싶어 할 때
1. 확정 오더에서 **More ▾** › **Divide…** 를 누릅니다.
2. **Move** 에 라인마다 새 오더로 옮길 수량을 적습니다 — 라인 전체도, 일부도 됩니다.
3. **Check** 로 결과를 읽고 **Divide** 를 누릅니다. "New order: …"(새 오더)가 나옵니다.
- 확보한 재고는 라인을 따라갑니다. 새 오더는 같은 머리(고객 · 조건 · 주소)를 가집니다.
- 콤보는 콤보 단위로 옮겨집니다.

**합치기(Merge)**
고객이 여러 번 보낸 오더를 한 번에 보내야 할 때 씁니다.
1. 초안에서 **More ▾** › **Merge…** 를 누릅니다. 같은 고객 · 같은 창고 · 같은 통화의 Warehouse 오더 중 초안이나 확정 상태인 것이 나옵니다.
2. 둘 이상 체크하고 **Preview** 를 누릅니다.
3. **Orders** · **Header from** · **Order date** 와 라인을 읽고 **Merge** 를 누릅니다. **새 초안**이 열립니다.

합치기가 하는 일:
- 머리는 가장 오래된 오더에서 옵니다. 머리가 서로 달랐던 곳은 창에 보입니다 — 새 초안에서 고칩니다.
- **Order date** 는 합친 날입니다.
- 라인 가격은 그대로 두고 손으로 정한 가격으로 표시합니다. 오늘 가격이 더 낫다면 창이 알려 줍니다 — 원하면 라인을 고칩니다.
- 운임은 옮겨지지 않습니다 — 다시 넣습니다. 선수금은 새 오더로 옮겨집니다.
- 옛 오더들은 merged(합쳐짐)로 닫힙니다. 되돌리기는 없습니다.
- 새 오더는 초안이라 아무것도 확보돼 있지 않습니다. 다시 **Confirm** 해야 재고가 확보됩니다.

**합치기 — 매니저 이상**
- 이미 확정된 오더는 매니저만 합칠 수 있습니다("A confirmed order is included — a manager has to do this merge.").
- 확정 오더의 **Merge…** 단추는 매니저에게만 보입니다.

**창고 바꾸기(Change warehouse) — 매니저 이상**
- 매니저는 Staff 에서 그 사람에게 Location 을 체크한 창고의 오더만 창고를 바꿀 수 있습니다(체크가 없으면 모든 창고). supervisor · admin 은 모든 오더의 창고를 바꿀 수 있습니다.
- 다른 창고 오더면 **Preview** 를 누를 때 거절됩니다: "Order SO-99001 is in (its location) — you can only change the warehouse of orders in your locations (ask a supervisor) — nothing was saved"
- 옮긴 뒤에는 새 창고의 오더입니다. 그 창고에 Location 체크가 없는 매니저는 다시 되돌릴 수 없습니다 — supervisor 에게 부탁합니다.
1. 아직 창고로 가지 않은 확정 오더에서 **More ▾** › **Change warehouse…** 를 누릅니다.
2. **Move to** 를 고르고 **Preview** 를 누른 뒤 **Change warehouse** 를 누릅니다.
- "Reservations here are released and taken again in the new warehouse. Whatever it does not have becomes a backorder order."(여기 확보한 것은 풀고 새 창고에서 다시 확보 · 없는 것은 백오더 오더)

**조심할 것**
- 열린 백오더가 있는 오더는 합칠 수 없습니다. 먼저 백오더를 진행(Proceed)한 뒤 합칩니다([백오더](#sales-backorders)).

<!-- SCREENSHOT: sales-divide-merge-1 · Merge 미리 보기: Orders · Header from · Order date 와 라인 목록 -->

<a id="sales-backorders"></a>
## 백오더
<!-- screen: so-backorders.html · BUILD 2026-12-01 · bo mail csv v2 -->
<!-- who: sales, office -->

**무엇인가**
백오더는 고객이 주문했지만 확정 때 확보하지 못한 것입니다. 재고가 들어올 때까지 따로 오더(예: SO-99001a)로 기다립니다. 프리오더도 같은 방식으로 기다립니다.
창고에서 모자란 몫도 백오더가 됩니다 — [물건이 모자랄 때](04-wms.md#wms-pick-short)
**Sales ▾** › **Backorders** 에는 탭이 넷 있습니다: **Arrivals**(처음 열림) · **Insights** · **All backorders** · **Emails**
**Arrivals** · **Insights** · **All backorders** 에는 스토어 필터가 있습니다: **All stores** · **Warehouse Backend**(IMS 에서 만든 오더) · **Web — asung.ca** · **Web — aonebeauty.com**

**Arrivals(입고)**
- 맨 위 **Ready to ship now** 는 지금 재고로 보낼 수 있는 백오더입니다.
- 그 아래는 들어온 재고와 그것을 기다리는 고객입니다. 같은 브랜치 고객이 먼저 나옵니다. **Other branches**(다른 브랜치)는 회색입니다 — 먼저 재고를 옮기거나 오더의 창고를 바꿉니다.

**진행(Proceed) — 매니저 이상**
1. 줄의 **proceed**(**Arrivals** 나 **All backorders**)나, 오더 화면의 **Proceed backorder…** 를 누릅니다.
2. **Proceed SO-99001a — reserve stock that is here now** 창이 **Reserved**(확보) 와 **Still backordered**(아직 백오더)를 보여 줍니다. **Proceed** 를 누릅니다.
- 진행은 오더 전체에 걸립니다 — 그 오더의 다른 백오더 라인도 재고가 되는 만큼 함께 확보됩니다.
- 그 뒤 오더를 **Release to WMS** 로 보낼 수 있습니다.

**All backorders(모든 백오더)**
모든 백오더 · 프리오더 라인입니다. **Open** · **Ended (backorders)** · **All**, 고객 · 공급처 · 브랜드 · SKU · **Arrived since** · 날짜로 필터합니다. **↓ CSV** 는 필터에 맞는 것을 내려받습니다.

**Send backorder notice(백오더 알림 보내기) — 매니저 이상**
백오더 물건을 보낼 수 있다는 메일을 손으로 고객에게 보냅니다. "Orders from aonebeauty.com are not emailed automatically"(aonebeauty.com 오더는 자동 메일이 안 나간다) — 그 오더는 이것으로 보냅니다.
1. **All backorders** 에서 열린 백오더 라인을 체크합니다.
2. **Send backorder notice…** 를 누릅니다. 나갈 메일과, 안 나갈 고객 · 라인이 까닭과 함께 나옵니다(예: "already emailed"(이미 보냄) · "no stock to fill it yet"(아직 채울 재고 없음)).
3. **Send N emails** 를 누릅니다. 백오더 메일을 꺼 둔 고객이 있으면 먼저 묻습니다 — 좋다고 하면 그래도 보냅니다.
- "Each line is emailed once — after this, the automatic runs leave these lines alone."(라인마다 한 번만 · 그 뒤 자동 메일은 이 라인을 건드리지 않는다)

**Insights(분석)**
백오더로 잃는 금액(**Lost sales**)과 자꾸 모자라는 SKU 를 보여 줍니다. SKU 를 누르면 그 오더들이 보입니다.
- 매니저 이상: **mark…** 는 진짜 수요가 아니었던 잃은 판매를 셈에서 뺍니다(**Staff error** · **Duplicate entry** · **Test** · **Other**). **unmark** 는 다시 넣습니다.

**Emails(메일)**
고객에게 가는 입고 알림 메일입니다. 정해진 아침마다 브랜치별로 한 번씩 돕니다. **Only runs with a problem** 은 확인이 필요한 것만 보여 줍니다.
- 이 탭에는 백오더 입고 알림만 보입니다. 문서 메일(인보이스 · 크레딧 노트 등)은 **Sales ▾** › **Emails** 에 있습니다 — [보낸 문서 메일](#sales-emails)
- **↓ CSV ▾** › **Emails**(메일 하나에 한 줄) · **Lines**(메일마다 백오더 라인 하나에 한 줄 · SKU 와 수량) — 필터에 맞는 메일
- 매니저 이상: 확인이 필요한 메일에서 **Close as sent** · **Send again** · **Cancel**
- 고객이 이 메일을 받는지는 고객 화면에서 정합니다 — [고객 찾기 · 더하기](#sales-customers)

**백오더가 끝나는 길**

| 끝남 | 뜻 |
|---|---|
| Taken over by a new order | 고객이 같은 제품을 다시 주문했고 그 오더가 확정됐다 |
| Proceeded (stock reserved) | 재고가 와서 매니저가 진행했다 |
| Expired | 원래 주문일에서 90 일이 지나도록 아무도 진행하지 않았다 |
| Cancelled | 누군가 취소했다 |
| Merged | 다른 오더에 합쳐졌다 |

**조심할 것**
- 만료는 나뉜 날이 아니라 **원래** 주문일부터 셉니다.
- 무상 라인(예: replacement)의 백오더는 만료되지도, 이어받히지도 않습니다. 진행하거나 취소해야만 끝납니다.
- 프리오더도 만료되지 않고 이어받히지 않습니다. 진행하거나 취소할 때까지 기다립니다.

<!-- SCREENSHOT: sales-backorders-1 · Arrivals 탭: Ready to ship now 와 한 입고 아래 기다리는 고객들 -->

<a id="sales-charges"></a>
## 운임과 그 밖의 비용
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: office -->

**무엇인가**
비용은 오더에 붙는 금액만 있는 라인입니다 — 운임, 포장비 등. 인보이스에서 제품 아래에 나옵니다.

**언제**
운임은 보통 실제 금액을 아는 **Ship & invoice** 때 넣습니다. 고객과 미리 금액을 정했으면 먼저 넣어도 됩니다.

**어떻게**
1. 초안에서 **More ▾** › **Add a charge** 를 누릅니다. 서비스 오더 초안에서는 단추가 앞에 있습니다.
2. **Name** 은 "Freight" 로 시작합니다. 다른 비용이면 바꿉니다.
3. **Amount**(금액)를 적습니다(0 이상).
4. **Discount**: **none** · **%** · **$** 와 숫자
5. 원하면 **Description**, 그리고 **Account**(계정)를 고릅니다. 새 비용은 **_99_**(운임 매출)로 시작합니다. 운임이 아닌 비용이면 다른 계정을 고릅니다.
6. **Save** 를 누릅니다. **✎** 는 비용을 고치고, **✕** 는 지웁니다.

**팩이 끝난 뒤 — master 권한도 필요**
**Finalized** 오더에서도, 판매 오더를 다루면서 **master 권한도 있는** 사람은 **More ▾** › **Add a charge** 를 누를 수 있습니다(예: 포장비). "The charge goes on the invoice when you Ship & invoice — the Ship & invoice window shows it."(Ship & invoice 때 인보이스에 실린다)

**알아 둘 것**
- **Ship & invoice** 전에는 Warehouse 오더의 운임에 **estimate**(견적) 표시가 붙습니다: "Before Ship & invoice the freight is an estimate — Ship & invoice updates this line with the actual freight"
- "Tax follows the order's tax rule."(세금은 오더의 세금 규칙을 따른다)
- 할인은 인보이스에 따로 한 라인으로 나옵니다 — 운임과 운임 할인을 나눠 둡니다.

**서비스 줄은 운임과 따로 보입니다**
서비스 줄 — 떨이(final sale) · 서비스 오더의 줄 — 은 운임이 아니어서 화면이 따로 보여 줍니다:
- 오더에서: 합계 칸에 서비스(담긴 것에 따라 **Services** · **Final sale items** · **Services & final sale**)가 **Charges**(운임 · 그 밖의 비용)와 따로 나옵니다. 비용 자리는 표 둘 — 서비스 표와 **Charges** 표. 서비스만 있고 운임 줄이 없으면 **Charges** 표는 없습니다. **Lines CSV** 의 끝도 둘로 나뉩니다.
- **Sales Invoices** 도 같습니다: 합계 칸 · **Orders** 표(서비스가 있으면 **Services** 칸) · 줄 표(서비스 표와 **Freight and charges**)
- **Raise a credit note…** 에서는 서비스가 **Freight and charges** 위에 따로 표로 나옵니다.
- 종이는 [인쇄와 메일](#sales-print-email)에 있습니다.

**조심할 것**
- "A charge cannot be negative — money back is a credit note."(비용은 음수가 될 수 없다 · 돌려줄 돈은 크레딧 노트)
- 체크아웃에서 운임을 이미 낸 웹 오더가 있습니다. 그런 오더에는 팩이 끝난 뒤 **Add a charge** 가 나오지 않습니다.

<a id="sales-ship-invoice"></a>
## Ship & invoice(출고 + 인보이스)
<!-- screen: so.html · BUILD 2026-12-09 · so fc v2 · dk2 -->
<!-- who: office -->

**무엇인가**
창고가 오더를 끝내면 상태가 **Finalized** 가 됩니다. 그러면 오피스가 **Ship & invoice** 를 누릅니다: 물건이 장부에서 빠지고 인보이스가 발행됩니다. 한 번에 일어납니다.

**언제**
**Finalized** 오더를 보낼 준비가 되면 바로. 보통은 창고가 Finalize 때 Freightcom 견적 · 예약을 이미 해 두었습니다 — 그러면 창이 예약과 함께 열립니다.

**어떻게 — 오더 하나**
1. **Finalized** 오더를 열고 **Ship & invoice…** 를 누릅니다.
2. 맨 위 **What the warehouse packed** 에 팔레트 · 박스마다 크기와 무게가 나옵니다. "⚠ … unit(s) have no dimensions — ask the warehouse before quoting freight."(크기 없는 짐 · 창고에 먼저 묻는다)
3. 그 아래 **Ship to** 에 배송 주소가 나옵니다. 틀렸으면 다른 일보다 먼저 [팩된 오더의 배송지 바꾸기](#sales-change-ship-to)
4. **Freight** 에 Freightcom 견적과 예약이 나옵니다. 창고가 예약했으면 창이 열릴 때 운송사 · 송장 번호 · 운임이 채워집니다. 예약이 없거나 견적이 틀렸으면 여기서 견적 · 예약합니다 — [Freightcom — 견적 · 예약 · 라벨](04-wms.md#wms-freightcom)
5. 오더의 운임 라인 금액을 확인하거나, **Freight amount** 에 새 라인 금액을 적습니다. 비우면 운임 라인이 없습니다.
6. **Carrier**(운송사)와 **Tracking number**(송장 번호)를 확인합니다(박스가 여럿이면 쉼표로 나눔). 필요하면 **Shipping notes** 도 적습니다.
7. **Preview** 를 누릅니다. **What will happen** 을 읽습니다: 라인마다 **Ordered** · **Ships** · **Short**, 비용, 인보이스
8. **Ship & invoice** 를 누르고 확인합니다. 여기서는 되돌릴 수 없습니다.
9. 결과에 **Invoice** · **Amount due** · **Still owed** 와 **Print invoice** · **Email invoice…** 단추가 나옵니다.

**운임 견적 · 예약이 안 될 때 — Shipping check**
1. **Freight** 칸을 엽니다. 칸 맨 아래 **Shipping check** 가 무엇이 막고 있고 무엇을 누를지 알려 줍니다.
2. "✕" 줄은 다음 단계를 막는 것, "!" 줄은 알림입니다. 줄마다 "→" 뒤에 할 일이 있습니다. 그대로 합니다.
3. "✓ Shipping check: ready for …" 면 다음 단계로 가도 됩니다.
- 오더를 체크하거나 풀 때, 빨간 글이 뜬 뒤에 다시 확인합니다.
- "Do not roll the order back or cancel it to get past this — follow the steps above."(막혔다고 롤백 · 취소하지 말고 위 단계를 따른다)
- IMS 가 아직 모르는 거절이면 그렇다고 나오고, IMS 관리자에게 이미 알림이 갔습니다 — 오더를 그대로 둡니다.
- Claude 에게 "SO-99001 왜 운송 예약이 안 돼?" 라고 물어도 같은 답이 나옵니다.

**여러 오더를 인보이스 한 장으로**
1. 같은 창에서 **Other packed orders for …** 를 엽니다 — 같은 청구처 · 같은 통화의 **Finalized** 오더(30 개까지)
2. 함께 보낼 오더를 체크합니다. 이 오더와 상자 · 팔레트를 함께 쓰는 오더는 저절로 체크됩니다: "SO-99002 shares boxes or pallets with SO-99001 — ticked, they ship together."(같은 상자 — 함께 나간다) 아직 팩되지 않은 오더면 먼저 끝냅니다.
3. **Get freight quotes**(또는 **Quote again**)는 이 오더와 체크한 오더만 견적합니다 — 다른 오더는 넣지 않습니다. 체크한 오더가 견적의 오더와 다르면 **Freight** 칸에 알림이 나오고 예약이 멈춥니다: "The ticked orders are not the ones on this quote — press Quote again first, then book."(먼저 Quote again)
4. 예약되면 거기 든 오더 모두에 같은 운송사 · 송장 번호가 들어갑니다. 운임은 오더 하나에만 — **Freight goes on** 에서 고릅니다. 한 운송 건에 함께 들지 않은 오더는 운임 · 운송사 · 송장 번호 · 메모를 따로 적습니다.
5. **Preview** 뒤 **Ship & invoice** 를 누릅니다. "Orders invoiced together go on one invoice for this bill-to (or one per store, if the customer is set to split by store)."(함께 낸 오더는 청구처 한 장 · 매장별로 나누는 고객이면 매장마다 한 장)

**운송사 종류**
- 운송 회사: "A tracking number is needed."(송장 번호가 필요하다)
- **Pickup**: "the customer collects it. No tracking number."(고객이 찾아간다 · 송장 없음) [픽업 오더와 추적번호](#sales-pickup)
- **Delivery**(우리 트럭): 송장 번호 없음

**Counter 오더 — 매니저 이상**
1. 확정된 counter 오더에서 **Hand over — ship and invoice…** 를 누릅니다.
2. 창에 라인마다 꺼낼 bin 과 금액이 나옵니다: **Invoice total** · **Paid for this order** · **Credit / balance used** · **Amount due**
3. **Ship and invoice** 를 누릅니다. "Nothing blocks the hand-over — whatever is not paid stays as an unpaid invoice."(막는 것은 없다 · 안 낸 돈은 미수 인보이스로 남는다)
- 라인마다 bin 이 있어야 합니다. bin 이 비면 넘기기가 멈춥니다: "Pick a bin for line N (SKU) — type the bin it is taken from, or UNASSIGNED if it has no shelf yet."(꺼낸 bin 을 적거나, 아직 선반이 없으면 UNASSIGNED)
- 이 브랜치에 bin 이 없는 제품은 **UNASSIGNED** 에서 나갑니다(노란 테두리 · From "no shelf yet"). 나중에 [Action Centre › Sold without stock](06-action-centre.md#action-sold-short) 에서 셉니다.

**알아 둘 것**
- 주문보다 덜 팩됐으면: "the rest goes to a backorder order"(나머지는 백오더 오더로 · [물건이 모자랄 때](04-wms.md#wms-pick-short))
- **Put back to the shelf**(선반에 돌려놓기): 콤보는 통째로 나가거나 안 나갑니다. 콤보가 다 갖춰지지 않으면 남는 구성품을 bin 에 돌려놓으라는 목록이 나옵니다.
- **Take off…** 로 뺀 물건은 먼저 박스에서 나와야 합니다 — 창고가 Put back 을 Done 할 때까지 **Ship & invoice** 는 기다립니다.
- 오더에 이미 받은 결제는 그 인보이스에 저절로 붙습니다.
- **Preview** 뒤에 창의 무엇을 바꾸면 **Preview** 를 다시 누릅니다.
- 미리 보기 아래 **Applied automatically when the invoice is issued**(발행 때 저절로 붙는 것)에 인보이스가 스스로 가져갈 돈이 보입니다: **Prepaid for this order**(이 오더 선수금) · **Credit used**(크레딧) · **Money on account used**(계정의 돈), 그리고 **Amount due** — 인보이스가 받을 금액과 같습니다. 오더들이 인보이스 여럿이 되면 줄도 따로입니다(**Invoice 1** · **Invoice 2** …). "Nothing is applied automatically" 면 전액이 남습니다.
- Shopify 로 카드에 돌려줄 크레딧 노트는 쓰이지 않습니다: "⚠ Credit CR-99001 (…) is not used on this invoice automatically — it goes back to the card through Shopify." [크레딧 노트](#sales-credits)를 보세요.
- **Last PROFORMA**: 고객에게 Ship Ready(PROFORMA)를 메일로 보냈으면 **Freight** 칸에 그 운임이 나옵니다. "The invoice freight follows the PROFORMA the customer was sent. The new quote is only for booking."(인보이스 운임은 고객이 받은 PROFORMA 를 따른다 · 새 견적은 예약용) 새 견적도 있으면 **Use PROFORMA freight**(기본) 또는 **Use new quote** 를 고릅니다 — 단추에 금액이 있고 쓰는 쪽에 ✓ 가 붙습니다. PROFORMA 를 쓸 수 없으면 까닭이 나옵니다 — 예: "the ship-to changed after it was sent — not used"(보낸 뒤 배송지가 바뀜) · "the email failed — not used"(메일 실패).
- 운임 견적에 든 오더가 취소되면 그 견적은 닫힙니다. 남은 오더는 **Get freight quotes** 부터 다시 합니다. 이미 한 예약은 그대로 둡니다.
- **Freight** 칸에는 Freightcom 픽업과 배송 상태도 나옵니다 — [Freightcom — 견적 · 예약 · 라벨](04-wms.md#wms-freightcom). 출고한 뒤에도 오더의 **Carrier** 아래에 배송 상태가 나옵니다. 모든 예약은 [Freightcom — 쉽먼트 보드](#sales-freightcom).

**출고 전에 고객이 일부를 빼 달라고 할 때**
먼저 **Take off…** 를 누릅니다 — [팩된 오더에서 물건 빼기(Take off)](#sales-take-off). 바로 저장되고, **Ship & invoice** 에는 **Taken off before shipping** 으로 나옵니다. 이미 출고한 물건은 크레딧 노트로 돌려받습니다 — [크레딧 노트](#sales-credits)

<!-- SCREENSHOT: sales-ship-invoice-1 · Ship & invoice 창: 운임 · 운송사 · 송장 · "Other packed orders for …" 펼친 모습 -->

<a id="sales-take-off"></a>
## 팩된 오더에서 물건 빼기(Take off)
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**무엇인가**
창고가 이미 팩한(**Finalized**) 오더에서 고객이 일부를 원하지 않을 때. **Take off…** 는 그 물건을 **바로** 오더에서 뺍니다: 수량이 오더에서 빠지고, 재고가 다른 오더에 풀리고, 창고에 박스에서 꺼내라는 **Put back** 할 일이 생깁니다. 뺀 상태의 proforma 를 지금 고객에게 보내고, Ship & invoice 는 나중에 합니다.

**언제**
**Finalized** 오더에서만. 창고가 시작하기 전(**Confirmed**)이면 오더 수량을 고칩니다. 창고가 픽 · 팩 중이면 거부됩니다.

**어떻게**
1. **Finalized** 오더를 열고 **Take off…** 를 누릅니다 — 또는 **Ship & invoice** 창의 "Customer wants something off SO-…?" 옆 **Take off…**
2. 라인마다 **Take off now** 에 뺄 수를 적습니다 — 남은 만큼까지(**Ordered** − **Taken off**)
3. **Reason** 을 고릅니다: **Customer took it off**(고객이 뺐다) · **Not wanted**(원하지 않음) · **Other — write a note**(그 밖 — **Note** 필수)
4. **Preview** 를 누릅니다. 선반에 돌려놓을 것(어느 박스에서 어느 bin 으로) · 수량이 바뀌어 달라지는 가격 · 다른 오더에 풀리는 재고가 나옵니다. "Preview ready — nothing has been saved yet."(아직 저장 안 됨)
5. **Take off now** 를 누릅니다. 바로 저장됩니다.
6. 창고가 박스에서 꺼내 선반에 두고 Done 을 누릅니다 — [Put back](04-wms.md#wms-put-back)

**그 뒤 Ship & invoice**
- **Ship & invoice** 미리 보기에 **Taken off before shipping**(출고 전에 뺀 것)이 나옵니다: SKU · 수량 · 라인 · 사유 · 누가 · 언제 · Put back 이 아직 열렸는지
- Put back 이 열려 있으면 **Ship & invoice** 는 기다립니다: "Preview ready — Ship & invoice waits: items taken off are still in the box (see below). The proforma can still be printed or emailed."(뺀 물건이 아직 박스에 있다 · proforma 는 인쇄 · 메일 가능) **Waiting for the warehouse — SO-…** 상자에 아직 박스에 있는 것이 나옵니다.
- 매니저 이상: 창고가 박스에서 꺼냈다고 확인해 주면 **Confirm put back…** 을 누르고 누가 박스를 확인했고 무엇을 찾았는지 적습니다(필수).
- 인보이스 · Ship Ready(proforma) · 인쇄한 sales order 의 그 라인 아래에 "Ordered 30 · removed at customer's request 5" 가 찍힙니다. 통째로 뺀 라인은 끝에 **Removed at customer's request** 표로 나옵니다.
- 오더 합계는 주문 − 뺀 것으로 셉니다.

**되돌리기(Undo)**
- **Taken off before shipping** 에서 **Undo** 를 누르면 그 빼기가 오더로 돌아갑니다 — 그 Put back 이 아직 열려 있을 때만 · 그 라인의 마지막 빼기부터 · 미리 보기가 먼저 나옵니다.
- 창고가 이미 선반에 돌려놓았으면(새 오더로) · 다른 오더가 그 재고를 잡았으면 · 창고가 Finalize 를 되돌렸으면 거부됩니다.

**알아 둘 것**
- 한 라인을 여러 번 뺄 수 있습니다(오늘 2 · 내일 1).
- 콤보는 콤보 라인에서 통째로 빠집니다.
- 가격: 수량이 줄어 조건을 잃은 수량 할인은 사라집니다 — 오더 수량을 고칠 때와 같습니다.
- 오더의 마지막 물건은 뺄 수 없습니다 — WMS 에서 되돌린 뒤 오더를 취소합니다.
- Shopify 에 돈이 잡힌 웹 오더(카드 결제 · 승인)는 뺄 수 없습니다: 통째로 Ship & invoice 하고, 뺀 것만큼 크레딧 노트를 냅니다 — 카드 환불은 크레딧에서 나갑니다. Shopify 에 낸 돈이 없는 웹 오더(예: asung.ca 외상)는 뺄 수 있습니다 · Shopify 오더 수량이 줄어든 뒤에야 IMS 가 Shopify 에 **Paid** 를 보냅니다.
- 창고가 Finalize 를 되돌려도 뺀 것은 그대로입니다 · 창고는 주문 − 뺀 것을 다시 팩합니다.

**예**
30 주문 · 30 팩 · 고객이 5 를 뺌 → 오더와 인보이스는 25(그 아래 "Ordered 30 · removed at customer's request 5") · 창고가 5 를 선반에 돌려놓음 · 크레딧 노트 없음

<a id="sales-change-ship-to"></a>
## 팩된 오더의 배송지 바꾸기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: office -->

**무엇인가**
창고가 Finalize 한 뒤에 고객이 새 배송 주소를 주면, 오피스가 **Ship & invoice** 창에서 주소를 바꾸고, 운임을 다시 견적 · 예약하고, 박스의 라벨을 갈아 붙입니다.

**언제 바꿀 수 있나**
- **Draft**: 오더 화면의 **Ship to…** 로([새 판매 오더](#sales-new-order))
- **Confirmed** · **Released to WMS** · **Working**: 여기서는 못 바꿉니다 — 창고가 Finalize 할 때까지 기다립니다.
- **Finalized**: 여기, **Ship & invoice** 창에서
- **Ship & invoice** 뒤: 더는 못 바꿉니다. "… the ship-to can no longer be changed"

**어떻게**
1. **Finalized** 오더를 열고 **Ship & invoice…** 를 누릅니다.
2. Freightcom 예약이 있으면 먼저 취소합니다: **Freight** 에서 **Cancel booking** 을 누릅니다(Freight booking 권한 — 없으면 권한이 있는 사람에게 부탁). 그 전에는 **Change ship-to…** 가 "Cancel the Freightcom booking first."(먼저 Freightcom 예약을 취소하라)라고 합니다.
3. **Ship to** 줄에서 **Change ship-to…** 를 누릅니다.
4. **Saved address**(저장된 주소)를 고르거나, 칸에 새 주소를 적습니다.
5. **Change these orders too**(이 오더들도 함께 바꾸기)에 같은 주소로 가는 다른 Finalized 오더가 나옵니다 — 이 창에서 체크한 오더나, 이 운임 견적을 함께 쓰는 오더. 미리 체크돼 있습니다. 보통 그대로 둡니다.
6. 새 주소면 **Add this address to the customer's saved addresses**(고객 주소록에 더하기)가 체크돼 있습니다(저장된 주소를 고르면 저절로 풀림). 알면 **Residential** · **Tailgate** · **Inside delivery** 도 정합니다.
7. **Save the new ship-to** 를 누릅니다. "✓ Ship-to changed on …" 과 경고가 나옵니다.
8. **Freight** 에서 **Get freight quotes** 를 누르고, 요율을 고르고, **Book** 합니다 — [Freightcom — 견적 · 예약 · 라벨](04-wms.md#wms-freightcom)
9. 새 라벨을 인쇄합니다. 직접 창고에 가서 박스의 옛 라벨을 떼고 새 라벨을 붙입니다. 취소된 라벨은 픽업 때 운송사가 스캔하면 걸립니다.
10. **Preview** 뒤 **Ship & invoice** 를 누릅니다.

**예**
Customer A 의 SO-99001 이 Finalized 이고 Toronto 로 예약돼 있습니다. Customer A 가 Calgary 로 보내 달라고 합니다. 예약을 취소하고, 배송지를 바꾸고, 다시 견적 · 예약하고, 새 라벨을 인쇄해 옛 라벨과 바꿔 붙인 뒤 Ship & invoice 합니다. 세금은 Ontario 에서 Alberta 로 저절로 바뀝니다.

**알아 둘 것**
- 주 · 나라가 바뀌면 세금 규칙을 다시 고릅니다: "The tax rule changed with the new ship-to … — the order totals follow the new rule. If a Ship Ready was already sent, send it again."(새 배송지로 세금 규칙이 바뀌었다 · 합계도 따라간다 · Ship Ready 를 이미 보냈으면 다시 보낸다)
- 새 주소는 고객 주소록에 하나 더 들어갈 뿐입니다 — "the customer's default ship-to does not change."(고객의 기본 배송지는 안 바뀐다) 기본은 고객 화면에서 바꿉니다([고객 찾기 · 더하기](#sales-customers)).
- **Change these orders too** 에서 체크를 푼 오더는 옛 주소 그대로입니다. "⚠ Taken off this invoice (old ship-to): … — ship it from its own Ship & invoice window."(이번 인보이스에서 빠짐 · 자기 Ship & invoice 창에서 보낸다) 인보이스도 따로 나갑니다.
- Shopify 쪽 오더의 주소는 바뀌지 않습니다.

**조심할 것**
- aonebeauty.com 웹 오더는 Shopify 에서 결제했습니다. 같은 주 안에서는 바꿀 수 있지만, 다른 주 · 나라로는 못 바꿉니다: "… was paid in Shopify … — its ship-to cannot move to another province or country"
- 주소를 바꾸면 운임 견적이 없어집니다 — "quote again after saving."(저장한 뒤 다시 견적)

<a id="sales-pickup"></a>
## 픽업 오더와 추적번호
<!-- screen: so.html · BUILD 2026-12-01 · so wl v4 -->
<!-- who: office, warehouse -->

**무엇인가**
운송사를 **Pickup** 으로 보낸 오더는 고객을 기다립니다. 고객이 가져갈 때까지 **waiting for pickup**(픽업 대기) 표시가 붙습니다.

**웹 오더 — 고객이 결제 화면에서 고른다**
asung.ca 결제 화면에서 고객이 **Delivery** 를 고릅니다: **Shipping** · **Pickup - Toronto** · **Pickup - Edmonton**. IMS 는 판매 오더를 만들 때 그 선택을 따릅니다:
- **Shipping** — 다른 웹 오더처럼 창고는 배송 주소로 정해집니다.
- **Pickup - Toronto** · **Pickup - Edmonton** — 그 창고 · 운송사 **Pickup** · 배송 메모에 **PICKUP**. 오더는 평소대로 확정됩니다 — IMS 가 멈추지 않습니다.
- 고른 브랜치가 고객 지역과 다르면(예: 온타리오 고객이 Edmonton 에서 픽업) 고른 대로 확정하고, 고객에게 확인하라는 경고를 붙입니다. 세금은 IMS 가 고객 주소로 매긴 그대로입니다.
- 선택 없이 들어온 오더는 **Shipping** 으로 처리하고 경고를 붙입니다 — 고객 메모를 읽습니다.
- IMS 는 판매 오더를 만들 때 한 번만 읽습니다. 그 뒤의 변경은 판매 오더에서 합니다.
경고와 할 일은 [웹 오더](#sales-web-orders)에 있습니다.

**어떻게 — 고객이 가져갔을 때**
1. 오더를 찾습니다. 목록 필터 **Waiting for pickup** 이 모두 보여 줍니다.
2. **Picked up** 을 누릅니다.
3. "Mark SO-99001 as picked up by the customer? … This cannot be undone here." 에 OK 를 누릅니다. 표시가 **picked up** 으로 바뀝니다.
- 웹 오더면 Shopify 에도 알립니다 — 고객에게 메일은 가지 않습니다.

**어떻게 — 운송사 · 송장 번호 고치기**
1. 운송 회사로 보낸 출고 오더에서 **More ▾** › **Fix tracking…** 을 누릅니다.
2. **Carrier** 나 **Tracking number** 를 고칩니다(박스가 여럿이면 쉼표로 나눔).
3. **Preview** 뒤 **Save** 를 누릅니다.
- 웹 오더면 Shopify 도 고쳐집니다 — 고객에게 메일은 가지 않습니다.

**조심할 것**
- **Pickup** 과 **Delivery** 는 송장 번호가 없습니다. 고르면 송장 칸이 잠깁니다.
- **Fix tracking…** 은 운송사 이름과 송장 번호만 고칩니다. 운송 회사 오더를 픽업으로 바꿀 수는 없습니다.

<a id="sales-print-email"></a>
## 인쇄와 메일
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; so-invoices.html · BUILD 2026-11-27 · inv split v1 ; ims-doc.js · doc v7 ; customers.html · BUILD 2026-11-12 · cs v8e -->
<!-- who: office -->

**무엇인가**
문서마다 쓰고 있는 양식으로 인쇄하거나, PDF 를 붙여 메일로 보냅니다.

| 문서 | 어디서 | 단추 |
|---|---|---|
| 판매 오더 | 인보이스가 아직 없는 열린 오더 | **Print ▾** › **Order** · **More ▾** › **Email order…** |
| Ship Ready(PROFORMA) | **Ship & invoice** 창 안 · **Preview** 뒤 | **Ship Ready (proforma)** · **Email Ship Ready…** |
| 인보이스 | **Ship & invoice** 결과, 그리고 **Sales Invoices** | 결과 창의 **Print invoice** · **Email invoice…** / **Sales Invoices** 의 **Print ▾** › **Invoice** · **Email to customer…** |
| 배송 영수증 | **Sales Invoices** | **Print ▾** › **Delivery receipt** |
| 팩킹 리스트 | **Sales Invoices**(택배 · 화물로 나가는 오더) | **Print ▾** › **Packing list** — 그리고 인보이스 메일에 붙어 나갑니다(아래) |

**어떻게 — 인쇄**
1. **Print ▾** 를 펼쳐 문서를 고릅니다(**Ship & invoice** 창과 그 결과 창에서는 단추가 따로 있습니다). 문서가 인쇄하거나 PDF 로 저장할 수 있게 열립니다.

**어떻게 — 메일**
1. 메일 단추를 누릅니다. 창에 보내는 사람(**From**)과 **To** · **Subject** · **Message** 가 채워져 나옵니다. **To** 에는 **Include in email** 이 켜진 연락처가 모두 들어 있습니다 — 청구처 고객과 그 문서의 매장 둘 다([고객 찾기 · 더하기](#sales-customers)).
2. **Contacts**(**To** 아래 · 연락처가 둘 이상일 때): 이번 메일을 받을 사람을 체크하거나 끕니다. "Tick who gets this email. This email only — contact settings stay as they are (change them in Customers)."(이번 메일에만 · 연락처 설정은 그대로 · 바꾸려면 Customers 에서) **To** 에 주소를 직접 쳐 넣어도 됩니다. 한 메일에 받는 사람은 10 명까지입니다.
3. **Attachments**: 이 문서의 PDF 는 늘 붙습니다. 더 붙이려면 **Attach files…** 를 누르거나 파일을 창에 끌어다 놓습니다(PDF · JPG · PNG · XLSX · CSV · DOCX · 한 장 10 MB 까지). **From IMS…** 를 누르면 이 고객의 문서 · 파일을 고릅니다 — 그 본사와 그 고객 자신의 매장까지, 같은 본사의 다른 매장은 아닙니다. **From IMS…** 에는 **Documents** · **Uploaded** · **Sent before** 탭이 있습니다. 추가 파일은 10 개까지이고 남은 자리가 창에 보입니다. **×** 로 뺍니다. 택배 · 화물로 나가는 인보이스면 **Packing list (PDF)** 도 체크된 채 있습니다 — "made when the email is sent · untick to leave it out"(보낼 때 만든다 · 빼려면 체크를 끈다)(아래 **인보이스 메일의 팩킹 리스트**).
4. 원하면 **Subject** · **Message** 를 고칩니다.
5. 다른 고객에게 청구되는 매장의 문서면 창에 "This sends 2 emails — …" 가 보입니다: "Each starts with its own greeting line; the rest is the same. One address gets one email."(통마다 인사말 줄만 다르고 나머지는 같다 · 한 주소는 한 통만) 인사말 줄을 고치면 모두 같은 메일을 받습니다("This sends 1 email — the greeting line was changed, so everyone gets the same message.").
6. **Send** 를 누릅니다. "The email goes out within a minute or two."(1~2 분 안에 나간다)

**Ship Ready**
- 인보이스가 생기기 전에 나갈 것과 금액을 보여 줍니다. **Ship & invoice** 창에서 먼저 **Preview** 를 누릅니다 — 미리 보기에 나온 그대로 찍힙니다.
- 인보이스 묶음마다 한 장입니다. 찍어도 아무것도 저장되지 않습니다.
- **Email Ship Ready…** 는 미리 보기의 인보이스가 하나일 때만 됩니다: "One email carries one PDF — with more than one invoice, print the Ship Ready instead"(메일 한 통에 PDF 하나 · 인보이스가 여럿이면 인쇄)

**인보이스 메일의 팩킹 리스트**
팩킹 리스트는 인보이스의 팔렛 · 박스마다 무엇이 들었는지 보여 줍니다. 인보이스의 오더가 택배 · 화물로 나가면 인보이스 메일에 저절로 붙습니다:
- 붙는다: 오더의 운송사가 택배 · 화물 운송사이거나, 운송사가 없어도 WMS 에서 팔렛 · 박스로 포장했다(또는 Freightcom 예약이 있다).
- 안 붙는다: 픽업 오더 · **Delivery** 오더 — WMS 에서 포장했어도. 크레딧 노트 · 판매 오더 · PROFORMA 에는 붙지 않습니다.
- 자동 인보이스 메일에도, 손으로 보내는 메일에도 붙습니다. 손으로 보낼 때는 **Attachments** 에 **Packing list (PDF)** 가 체크된 채 들어 있고, 끄면 인보이스만 갑니다.
- 모양: 인보이스마다 한 장 · 안에서 오더별. 오더의 매장이 둘 이상이면 매장별로, 아니면 팔렛별 · 박스별로 찍힙니다. **Direct pack** 으로 포장한 오더는 박스 구분 없는 줄 목록입니다. 같은 팔렛의 다른 손님 물건은 "Also contains goods for another customer"(다른 손님 물건도 있음)로만 보입니다.
- 팩킹 리스트 양식이 쓰는 중일 때만 붙습니다([문서](07-settings.md#set-documents)). 쓰는 양식이 없으면 인보이스만 가고, 메일 기록에 "packing list not attached — no layout in use"(쓰는 양식이 없어 안 붙임)가 남습니다.
- 팩킹 리스트를 못 만들면 IMS 가 다시 해 봅니다. 세 번째에는 인보이스만 보내고, **Sales ▾** › **Emails** 의 그 메일 기록에 "packing list failed — …"(팩킹 리스트 실패 — 까닭)가 남습니다.
- 메일에는 인보이스가 먼저, 그다음 팩킹 리스트가 붙습니다.

**팩킹 리스트 인쇄**
**Sales Invoices** 에서 **Print ▾** › **Packing list** 를 누릅니다. 인보이스 메일에 붙는 것과 같은 장을 쓰는 양식으로 찍습니다. 택배 · 화물로 나가지 않는 오더면 IMS 가 까닭을 말하고(예: "Pickup order — no packing list is attached." — 픽업 오더라 팩킹 리스트 없음) 아무것도 찍지 않습니다. IMS 이전 인보이스에는 **Print ▾** 가 없습니다.

**첨부 이름**
손님은 문서를 「종류 + 번호」 이름으로 받습니다:

| 문서 | 메일의 이름 |
|---|---|
| 인보이스 | `Invoice 99001.pdf` |
| 팩킹 리스트 | `Packing list 99001.pdf`(인보이스 번호) |
| 크레딧 노트 | `Credit note CR-99001.pdf` |
| 판매 오더 | `Sales order SO-99001.pdf` |
| Ship Ready(PROFORMA) | `Proforma SO-99001.pdf` — 그 PDF 의 오더 번호 · 오더가 둘이면 `Proforma SO-99001, SO-99002.pdf` |

- **From IMS…** 로 고른 문서도 보낼 때 같은 이름이 됩니다. **From IMS…** 목록은 아직 저장된 파일 이름을 보이고, 창에는 「 (2)」 가 붙기 전 이름이 보일 수 있습니다.
- 한 메일 안에서 이름이 겹치면 뒤의 문서에 「 (2)」 「 (3)」 … 가 붙습니다. 직접 올린 파일은 원래 이름 그대로이고, 겹치면 올린 파일이 이름을 먼저 차지합니다.
- 이 바뀜 전에 나간 메일은 나간 때의 이름 그대로입니다.

**종이의 서비스 줄**
인보이스 · Ship Ready · 배송 영수증에서 서비스 줄(떨이 · 서비스 오더 줄)은 운임 · 할증과 따로 찍힙니다:
- 같은 인보이스에 상품이 있으면 상품 표 아래 제목 달린 표로 — 담긴 것에 따라 **Final sale items** · **Services** · **Services & final sale**
- 서비스만 있는 인보이스(예: Amazon prep)는 제목 없이 본표 자리에 찍힙니다. 빈 상품 표는 없고, 운임이 없으면 운임 표도 없습니다.
- 상품 수량 합계("Total · N lines")는 상품 줄만 셉니다. 서비스 표는 자기 줄 수 · 수량을 따로 보입니다.
- 운임 · 서비스 줄의 메모는 설명에 이미 들어 있어도 한 번만 찍힙니다.
- 관세 할증(surcharge)은 운임 쪽에 그대로 있습니다.
- 크레딧 노트 · 판매 오더 종이는 아직 서비스를 운임 표에 함께 찍습니다.

**인보이스 메모**
**Sales Invoices** 에서 **Note** 옆의 **Edit** 를 누릅니다. "Note on the document (customers see it)"(고객이 보는 문서 메모). 인보이스에 찍힙니다. "Up to 2,000 characters. Leave it empty to remove the note."(2,000 자까지 · 비우면 메모를 지운다)

**자동 인보이스 메일**
고객의 **Final invoice emails** 가 **automatic** 이면([고객 찾기 · 더하기](#sales-customers)), 인보이스가 발행될 때 PDF 가 저절로 메일로 갑니다. 그래도 손으로 한 통 더 보낼 수 있습니다.

**알아 둘 것**
- 인보이스의 **Emails** 칸에 모든 메일이 보입니다: 언제 · 누구에게 · 상태(**waiting to send** · **sent** · **failed** …) · 보낸 사람(또는 "automatic")
- 아직 기다리는 메일은 **Cancel** 로 멈출 수 있습니다. 까닭을 적어야 합니다.
- 붙였지만 보내지 않은 파일은 창을 닫으면 지워집니다. 보낸 메일의 파일은 그 메일에 남습니다.
- 두 통으로 나간 문서는 **Emails** 칸에 둘 다 보이고, **email 1 of 2** · **email 2 of 2** 와 받는 이름이 붙습니다.
- 자동 인보이스 메일도 같은 규칙입니다: **Include in email** 이 켜진 연락처 모두 · 다른 고객에게 청구되는 매장이면 두 통.
- 모든 문서 메일은 **Sales ▾** › **Emails** 에도 보입니다 — [보낸 문서 메일](#sales-emails)
- **Sales Orders** 의 오더 번호 옆(목록과 오더 상세)에 마지막 PROFORMA · 인보이스 메일 꼬리표가 붙습니다: **proforma sent** · **invoice sent**, 또는 **sending** · **failed** · **unknown**("unknown — check the mail log" · 메일 기록을 확인). 마우스를 올리면 언제 · 누구에게 · 누가 보냈는지 보입니다.
- 오더의 **Email** 줄에 고객의 대표 이메일이 보입니다(청구처가 다르면 그 이메일도). "— no email on file —" 는 이메일이 없다는 뜻입니다 — [고객](#sales-customers)에서 연락처를 더합니다.
- 팩킹 리스트가 붙어야 하는데 없이 나간 인보이스 메일은 기록에 까닭이 남습니다: "packing list not attached — no layout in use" 또는 "packing list failed — …"(위 **인보이스 메일의 팩킹 리스트**)
- 배송 영수증은 지역 배송용입니다 — 기사가 서명을 받습니다. 메일로 보내지 않습니다.

<a id="sales-emails"></a>
## 보낸 문서 메일
<!-- screen: so-emails.html · BUILD 2026-11-21 · em v1 -->
<!-- who: office -->

**무엇인가**
**Sales ▾** › **Emails** 는 IMS 에서 보낸 문서 메일 — 인보이스 · PROFORMA · 판매 오더 · 크레딧 노트 — 을 최근 것부터 보여 줍니다.

**언제**
고객이 문서를 받았는지 볼 때, 무엇을 붙였는지 찾을 때, 안 나간 메일을 처리할 때.

**어떻게**
1. **Sales ▾** › **Emails** 를 엽니다.
2. 목록을 좁힙니다: **Every status**(예: **Result unknown — needs a check** · **Failed** · **Making the PDF** · **Sent**) · **Every document** · **All customers**("Only one customer — the bill-to, or the store on the document" — 청구처이거나 문서의 매장인 고객 하나) · **Order number (SO-…)** · 만든 날짜. **Clear** 를 누르면 다시 전부 보입니다.
3. 메일을 누릅니다. 누구에게 갔는지, 고객이 보는 그대로의 본문(글로 보려면 **Show plain text**), 첨부와 **Download**, 기록이 보입니다.
4. 확인이 필요한 메일에는 쓸 수 있는 단추가 보입니다: **Close as sent**("I found it in the ims@asung.ca Sent folder." — 보낸편지함에서 찾았다) · **Send again**("It is not in the ims@asung.ca Sent folder." — 보낸편지함에 없다) · **Cancel**("The customer does not need this email." — 고객에게 필요 없다)

**알아 둘 것**
- **Result unknown**: "The send was cut off, so we do not know if it went out."(보내다 끊겨 나갔는지 모른다) 단추를 누르기 전에 ims@asung.ca 보낸편지함을 봅니다.
- 두 통으로 나간 문서(청구처 · 매장 — [인쇄와 메일](#sales-print-email))는 한 통에 한 줄씩 두 줄로 보입니다.
- 오더의 History 와 오더 번호 옆 꼬리표는 두 통을 한 번으로 셉니다.

<a id="sales-invoices"></a>
## 판매 인보이스
<!-- screen: so-invoices.html · BUILD 2026-11-27 · inv split v1 -->
<!-- who: office, accounting -->

**무엇인가**
**Sales ▾** › **Sales Invoices** 에 모든 인보이스가 있습니다. 인보이스 한 장에 같은 청구처의 오더 여럿이 담길 수 있습니다. 인보이스 번호는 `99001` 같은 꼴입니다.

**인보이스 찾는 법**
1. "Invoice · customer · SO number · reference" 로 검색합니다.
2. 상태로 필터합니다: **Open — still owed**(미수) · **Overdue**(연체) · **Open with no due date**(기한 없는 미수) · **Paid in full**(완납) · **Cancelled** · **Carried over (before IMS)**(IMS 이전에서 넘어옴) · **All** — 그리고 발행일
3. 인보이스를 누릅니다. **Bill to** · **Issued** · **Due** · **Currency** · **Orders**(누르면 그 오더가 열림), 라인, **Payments** · **Credits applied** · **Emails** 가 보입니다.

**Cancel invoice… — 매니저 이상**
문서 전체가 틀렸을 때만 취소합니다. 일부만 틀렸으면 크레딧 노트를 만듭니다.
1. **More ▾** › **Cancel invoice…**(구분선 아래)를 누릅니다.
2. "Cancel invoice 99001? Its orders go back to shipped and wait for a new invoice." 에 까닭을 적고(필수) OK 를 누릅니다.
3. 오더가 **Invoice cancelled** 로 보입니다. 물건은 나간 그대로입니다.

**취소가 거절될 때**
- "Invoice 99001 has payments — settle it with a credit note instead"(이 인보이스에 받은 결제가 있다 — 취소 대신 크레딧 노트)
- "Invoice 99001 has credit note(s) CR-99001 — cancel those credit notes first"(발행된 크레딧 노트를 먼저 취소)
- "… credit note allocation(s) applied by hand — detach them first"(손으로 붙인 크레딧을 먼저 뗀다)
발행 때 저절로 붙은 선수금 · 받아 둔 돈은 저절로 풀려 고객 계정으로 돌아갑니다.

**Reissue… — 매니저 이상**
1. 취소된 인보이스를 열고 **Reissue…** 를 누릅니다.
2. "Issue a new invoice for SO-99001, dated today (Toronto)? Tax rates are taken as of today." 에 OK 를 누릅니다.
3. 새 번호로 새 인보이스가 열립니다. 취소된 번호는 다시 쓰지 않습니다.

**알아 둘 것**
- "⚠ No due date — the order had no payment term. It is not counted as overdue."(결제 조건이 없던 오더 · 연체로 세지 않는다)
- **IMS 이전의 인보이스**에는 **before IMS** 꼬리표가 붙습니다. IMS 를 시작할 때 고객이 아직 갚지 않은 돈입니다. 라인이 있는 원래 인보이스는 QuickBooks 에 있습니다. 여기서는 인쇄 · 메일 · 취소를 못 합니다. 결제와 크레딧 노트는 평소대로 붙고, **Paid before IMS** 에 그 전에 정리된 돈이 나옵니다. 반품은 **Credit with a reference number…** 로 합니다([크레딧 노트](#sales-credits)).
- **↓ CSV** 는 필터에 맞는 인보이스를, **↓ Lines CSV** 는 그 라인을 한 라인 한 행으로 내려받습니다.
- 넓은 목록과 **↓ CSV** 는 인보이스 합계를 나눠 보입니다: **Products**(오더 할인 뒤 제품) · **Freight & charges**(운임 · 그 밖의 비용 · 서비스 — 운임 할인 뒤) · **Surcharge**(추가 요금) · **Before tax**(세전) · **Tax**(세금). 세전 = 제품 + 운임과 비용 + 추가 요금. 화면의 **Surcharge** 칸은 목록에 추가 요금이 있는 인보이스가 있을 때만 보이고, CSV 에는 늘 있습니다. IMS 이전의 인보이스는 "carried over — no split"(넘어온 인보이스 — 나누지 않음)로 보입니다.
- 서비스 줄(떨이 · 서비스 오더 줄)은 운임과 따로 보입니다 — [운임과 그 밖의 비용](#sales-charges) 참고

<!-- SCREENSHOT: sales-invoices-1 · 인보이스 상세: Orders · Payments · Credits applied · Emails -->

<a id="sales-payments"></a>
## 고객 결제와 선수금
<!-- screen: so-payments.html · BUILD 2026-11-21 · pay fix v1 ; so.html · BUILD 2026-12-01 · so wl v4 -->
<!-- who: accounting, office -->

**무엇인가**
결제는 고객이 우리에게 준 돈입니다. IMS 는 그 돈이 어디로 갔는지 적어 둡니다: 인보이스로, 오더를 위해 맡아 둔 돈으로, 또는 고객 계정(잔액)으로.

**어떻게 — 인보이스 전 선수금**
1. 초안 오더에서 **More ▾** › **Take a deposit…** 을 누릅니다. 인보이스가 아직 없는 확정 · Finalized 오더에서는 **Take a payment…** 를 누릅니다.
2. "No invoice yet — the payment is recorded against this order and attaches itself when the invoice is issued."(인보이스가 생기면 저절로 붙는다)
3. **Method**(방법)를 고르고 **Amount** · **Paid on** · **Reference**(카드 영수증 · 수표 번호 등) · 필요하면 **Note** 를 적습니다.
4. **Account** 는 "Default for this method and branch"(방법과 브랜치의 기본) 그대로 두어도 됩니다.
5. **Record payment** 를 누릅니다. 인보이스가 나올 때까지 돈은 **Held for orders**(오더를 위해 맡아 둠)입니다.

**어떻게 — 인보이스에 결제하기**
1. 오더나 **Sales Invoices** 에서 **Take a payment…** 를 누릅니다. 창에 "Applied to invoice 99001 · still owed …" 가 나오고 금액이 채워집니다.
2. 금액을 확인하고 **Record payment** 를 누릅니다.

**어떻게 — 고객 계정에 넣기**
1. **Sales ▾** › **Customer Payments** 에서 **+ Money on account** 를 누르고, 고객을 골라 결제를 적습니다.
2. "It attaches itself to the next invoice they get — or open it here and attach it by hand."(다음 인보이스에 저절로 붙거나, 손으로 붙인다)
3. 손으로 붙이려면: 결제를 열고 **Attach to invoices…** → **Suggest (oldest first)**(오래된 것부터 제안) 또는 금액을 적고 → **Attach**

**예**
Customer A 가 계정에 $500.00 을 냅니다. 다음 인보이스 99001 은 $188.77 입니다. 발행될 때 $188.77 이 저절로 붙고 $311.23 은 계정에 남습니다.

**날짜가 뒤인 수표(post-dated)**
- "A post-dated cheque: the date written on the cheque (up to a year ahead) · one cheque = one payment."(수표에 적힌 날짜로 · 1 년 안 · 수표 한 장 = 결제 하나) 한 오더에 수표 열 장이면 결제 열 개 · 날짜는 장마다 따로입니다.
- 오늘 뒤 날짜의 결제에는 **post-dated** 가 붙습니다. 적은 순간부터 받은 돈으로 셉니다.
- 환불 날짜(**Refunded on**)는 오늘이나 그 앞만 됩니다.

**결제 고치기 — 매니저 이상**
결제는 맞는데 그 안의 무엇이 틀렸을 때 씁니다 — 금액 · 수단 · 날짜 · 참조 · 지점 · 계정 · 메모.
1. **Customer Payments** 에서 결제를 열고 **More ▾** › **Correct payment…** 를 누릅니다. "Change only what is wrong. A new payment replaces this one (this one is voided with your reason) and goes back on the same invoices. QuickBooks gets the void and the new payment."(틀린 것만 고친다 · 새 결제가 이 결제를 바꾸고(이 결제는 사유와 함께 Void) 같은 인보이스에 다시 붙는다 · QuickBooks 에는 Void 와 새 결제가 간다)
2. 틀린 칸을 고칩니다: **Method** · **Amount** · **Paid on** · **Reference** · **Branch** · **Account** · **Note**. **Branch** · **Account** 는 "(current)"(지금 그대로)에서 시작합니다. 수단을 바꾸면 계정이 새 수단의 기본으로 돌아갑니다 — 다른 계정이어야 하면 고릅니다.
3. **Reason**(필수 — 예: "it was an e-Transfer, not a cheque")을 적고 **Correct payment** 를 누릅니다.
4. **Payment corrected** 창에 새 결제와 인보이스마다 **Now**(지금) · **Was**(전)가 나옵니다. **Open the new payment** 를 누릅니다.
- 금액이 줄면 인보이스가 다시 남습니다: "⚠ The new amount is smaller — still owed again: …". 금액이 늘면 더한 만큼은 계정의 돈(money on account)으로 남습니다.
- 새 결제에는 **Corrected from**, 옛 결제에는 **Replaced by** 가 보입니다.
- "A wrong customer or currency cannot be corrected — void it and record a new payment."(고객 · 통화가 틀렸으면 Void 하고 새로 적는다) 환불에는 **Correct payment…** 가 없습니다.

**매니저 이상**
- **Refund…**(**Customer Payments** 에서): "A refund first pays off credit notes owed to the customer, then money on account. It cannot be more than both together."(먼저 고객에게 줄 크레딧, 그다음 계정의 돈에서 · 둘을 합친 것보다 많을 수 없다) **Record refund** 를 누릅니다.
- **Correct payment…** · **Void payment…** 는 결제의 **More ▾** 에 있습니다(아래 **결제 고치기**).
- **Void payment…**(구분선 아래): 아예 없어야 할 결제에 씁니다. "Everything it paid or covered is released — nothing is deleted."(그 결제가 갚은 것은 모두 풀리고, 지워지지는 않는다) 까닭이 필수입니다.
- 인보이스의 결제 라인에 있는 **detach** 는 그 결제를 인보이스에서 뗍니다. 돈은 계정으로 돌아갑니다.

**결제 태그**
**Sales Orders** 목록에서 인보이스가 나온 오더에 **unpaid**(미결제) · **partly paid**(일부 결제) · **paid**(완납) · **overdue Nd**(N 일 연체)가 붙습니다. 필터 **Any payment** · **Unpaid** · **Partly paid** · **Overdue** · **Paid** 로 찾습니다.

**알아 둘 것**
- **Customer Payments** 필터: **Active** · **Not attached — money on account**(안 붙은 계정의 돈) · **Held for orders** · **Refunds** · **Voided** · **All**
- 결제에는 바꿀 상태가 없습니다. 실제 결제의 실수는 **Correct payment…** 로 고치고, 없어야 할 결제는 Void 합니다.
- IMS 이전부터 고객이 맡겨 둔 돈은 수단이 **Carried over (before IMS)** 로 나옵니다. 손으로 만들 수 없고 **Correct payment…** · **Void payment…** 도 없습니다.
- **인보이스로 결제하는 웹 오더(Pay on Invoice):** 다른 오더처럼 결제는 IMS 에만 적습니다. 오더의 인보이스가 모두 결제되면 IMS 가 Shopify 오더를 저절로 **Paid** 로 바꿉니다. Shopify 에서 결제 표시를 하지 마세요.

<a id="sales-credits"></a>
## 크레딧 노트
<!-- screen: so-credits.html · BUILD 2026-11-25 · cr sr v1b ; so-invoices.html · BUILD 2026-11-27 · inv split v1 -->
<!-- who: accounting, office -->

**무엇인가**
크레딧 노트는 인보이스에 대해 고객에게 돈을 돌려줍니다 — 돌아온 물건, 너무 높았던 가격, 운임, 실수. 물건을 재고로 되돌릴 수도 있습니다. 크레딧 번호는 `CR-99001` 같은 꼴입니다.

**어떻게 — 매니저 이상**
1. **Sales Invoices** 에서 인보이스를 열고 **More ▾** › **Raise a credit note…** 를 누릅니다(또는 **Credit Notes** 의 **+ New credit note** 에서 인보이스를 찾습니다).
2. **Credit note**: **Reason** 을 고릅니다 — **Customer return** · **Damaged** · **Billing error** · **Price adjustment** · **Other**(Other 는 **Note** 필수). **Credit date** 와 **Goods come back to**(돌아올 브랜치)를 확인합니다.
3. **Products**: 라인마다 **Return**(돌려받을 수량)을 적습니다. **Can return** 이 아직 크레딧할 수 있는 수량입니다.
4. **Back to stock**: **to bin** 이면 물건이 재고로 돌아갑니다. bin 칸에는 "the bin the product sits in now (usual bin first)"(지금 그 제품의 bin · 평소 bin 먼저)가 미리 채워집니다. 재고에 넣지 않으려면 **not restocked**(**Damaged** · **Not returned** · **Other**)를 고릅니다.
5. **Freight and charges**: 돌려줄 운임이 있으면 적습니다. 그 할인은 저절로 따라옵니다. 인보이스에 서비스 줄(떨이 · 서비스 오더)이 있으면 그 위에 따로 표가 있습니다 — 제목은 **Services** · **Final sale items** · **Services & final sale** 가운데 하나입니다.
6. **Preview** 로 금액과 세금을 읽고 **Issue credit note** 를 누릅니다.

**IMS 이전에서 넘어온 인보이스**
**before IMS** 표가 붙은 인보이스는 IMS 오더가 없어 따라갈 세금 규칙이 없습니다. 이 인보이스에서 **Raise a credit note…** 를 누르면 **Tax rule** 칸이 나옵니다("— pick a tax rule").
- 규칙을 꼭 골라야 합니다. 고르지 않으면 크레딧 노트가 발행되지 않습니다.
- 고르기 전에는 **Preview** 가 손님 기본 배송지에서 제안한 규칙으로 셈합니다. 발행은 고른 규칙만 씁니다.
- 세금 없는 크레딧은 0 % 규칙을 고릅니다. 새 스폰서십 · 굿윌 크레딧은 아래 **스폰서십 · 굿윌 크레딧** 길로 냅니다.

**가격 조정**
고객은 물건을 그대로 가지고 차액만 돌려받습니다. **Price adjustment — past sale price** 에 **Qty to adjust** 와 **New unit price** 를 적습니다. "No stock moves."(재고는 움직이지 않는다) 사유는 **Price adjustment** 를 고릅니다.

**재입고 수수료(Restocking fee)**
판매한 지 60 일이 넘었으면 IMS 가 알림을 보이고 20 % 수수료를 제안합니다. 받으려면 **Charge a fee** 를 체크하고(% 를 바꿀 수 있다) **Fee account**(매출 계정만)를 고릅니다. 저절로 붙지는 않습니다.
**Credit with a reference number…** 창에도 같은 **Restocking fee** 칸이 있습니다. 거기서는 적은 **Invoice date** 로 60 일을 셉니다.

**출고 전에 뺀 물건**
이제 크레딧 노트를 쓰지 않습니다 — **Ship & invoice** 전에 **Take off…**: [팩된 오더에서 물건 빼기(Take off)](#sales-take-off). 크레딧 노트는 이미 나간 물건(반품 · 파손)이나, Shopify 에 돈이 잡혀 통째로 내보낸 웹 오더에만 씁니다.

**IMS 인보이스가 없는 판매**
IMS 이전의 인보이스라면 새 크레딧 창에서 **Credit with a reference number…** 를 누릅니다.
1. **Old invoice** 아래 **Invoice number** 에 종이 인보이스의 번호를 적고 **Find** 를 누릅니다. "Find fills the lines, prices and tax from the sales history before IMS."(IMS 이전 판매 이력에서 라인 · 가격 · 세금을 채운다) 번호가 옛 오더 여럿에 있으면 하나를 고릅니다.
2. 이력에 없으면 IMS 가 그렇게 알려 줍니다 — 또는 **Enter by hand** 를 누릅니다. **Find** 는 2025 년 11 월부터 IMS 로 바뀌기 전까지의 인보이스만 찾습니다. 그보다 오래된 인보이스는 **Enter by hand** 로 합니다. **Customer** 를 고르고 **Reference number**(필수) · **Invoice date**, 제품마다 **Unit price paid**(낸 단가)를 적습니다. 참조 번호는 종이 인보이스가 있으면 그 번호, 없으면(스폰서십 등) 글자가 섞인 번호입니다. 깎아 줄 인보이스는 여기에 적지 않습니다 — 크레딧을 발행한 뒤 **Attach to invoices…** 에서 고릅니다.
3. ⚠ 줄이 있으면 읽습니다 — 예: "Taxed at the old invoice's rate …"(옛 인보이스의 세율로) · "returning … but only … left on the old invoice"(옛 인보이스에 남은 것보다 많이 돌려받음)

**스폰서십 · 굿윌 크레딧(Sponsorship or goodwill credit)**
물건 값이 아닌 돈을 손님에게 줄 때(스폰서십 · 호의)입니다. 참조 번호 크레딧에 **Other adjustment** 한 줄로 냅니다.
1. 새 크레딧 창에서 **Credit with a reference number…** → **Enter by hand**(**Find** 아님)
2. **Customer**: 깎아 줄 인보이스를 받은 손님. 매장이면 그 매장을 고릅니다 — 크레딧은 낸 매장의 인보이스에만 붙습니다.
3. **Reference number**: 글자가 섞인 번호(예 `YEP2026-SPONSOR`). 숫자만 쓰면 옛 인보이스 번호와 엉킵니다. 깎아 줄 인보이스 번호를 넣는 칸이 아닙니다.
4. 제품 줄은 비워 둡니다. **Other adjustment** 에 셋 다 채웁니다 — **Description** · **Amount**(세전) · 계정 `_1150040036_` · Sponsorship Discounts. 설명이나 계정이 없으면 "An other line needs a description — nothing was saved" · "An other line needs account_id (no default) — nothing was saved" 로 멈춥니다.
5. ⚠ **Tax rule 을 0 % 규칙으로 바꿉니다.** 기본값 "Suggest from the customer's default ship-to" 를 두면 HST 13 % 가 붙어 1,000 크레딧이 1,130 이 됩니다. 0 % 규칙은 **Zero-rated (Sale)** · **Exempt (Sale)** · **Out of Scope (Sale)** 셋 — 셋 중 북키퍼가 정한 하나를 늘 씁니다.
6. **Preview**: 세금 규칙이 "picked by you" · Tax 0.00 · **Credit total** = 금액인지 보고 **Issue credit note**
7. 크레딧을 열고 **Attach to invoices…** 로 깎을 인보이스에 붙입니다. 붙이지 않으면 그 매장의 다음 인보이스에 저절로 붙습니다.
- ⚠ 일반 IMS 인보이스에서 **Raise a credit note…** 로 내지 마세요 — 그 길의 **Other adjustment** 는 그 인보이스의 세율을 따라갑니다.
- 이 일로 비재고 「상품」(SPONSOR 같은 SKU)을 만들지 마세요.

**크레딧 쓰기**
- 크레딧은 고객의 다음 인보이스가 발행될 때 저절로 붙습니다.
- 손으로 붙이려면: 크레딧을 열고 **Attach to invoices…** → **Fill oldest first**(오래된 것부터) 또는 금액을 적고 → **Attach**
- 돈으로 돌려주려면: **Refund on Customer Payments →**(매니저 이상)
- Shopify 에서 카드로 낸 웹 오더의 크레딧은 카드로 돌려줍니다 — 아래 **Refund to card (Shopify)**. **More ▾** › **Refund another way (Customer Payments) →** 는 Shopify 가 환불할 수 없을 때만 씁니다(예: 60 일이 넘은 오더).

**Refund to card (Shopify) — 매니저 이상**
"The customer paid by card on Shopify, so the money goes back the same way."(고객이 Shopify 에서 카드로 냈으니 같은 길로 돌려준다) 크레딧에 **Refund to card (Shopify)** 카드가 나오고, 지금 돌려줄 수 있는 금액이 보입니다.
1. 크레딧 노트를 열고 **Refund to card (Shopify)…** 를 누릅니다.
2. 금액(창에 나온 금액까지)을 적고 OK 를 누릅니다.
3. IMS 가 묻습니다: "Send … back to the card through Shopify? … IMS sends it within about a minute and Shopify emails the customer. Once sent it cannot be taken back. Until then you can withdraw it here."(1 분 안팎에 보내고 Shopify 가 고객에게 메일한다 · 보낸 뒤에는 되돌릴 수 없다 · 그 전에는 여기서 거둘 수 있다) OK 를 누릅니다. "Queued — IMS sends it to Shopify within about a minute".
4. 카드에 환불과 상태가 나옵니다: **Waiting to send** · **Sending to Shopify…** · **Refunded** · **Shopify refused** · **Not sent** · **Withdrawn**. 보내기 전에는 **withdraw** 로 멈추고, 실패한 것에는 **Retry** 가 있습니다("IMS first checks Shopify for this refund and only sends it if it is not there" — 먼저 Shopify 에 그 환불이 있는지 보고 없을 때만 보낸다).
- "A refund is in progress — this credit cannot be attached or refunded another way until it finishes."(환불이 끝날 때까지 붙이거나 다른 길로 환불할 수 없다)
- "This credit is not used on the customer's next invoice automatically — it goes back to the card."(다음 인보이스에 저절로 붙지 않고 카드로 간다) **Ship & invoice** 미리 보기도 그렇게 말합니다.
- **Shopify 에서 이미 직접 환불했나요?** 카드에 "Refunds made directly in Shopify for this customer's order"(이 고객 오더에 Shopify 에서 직접 한 환불)가 나옵니다. 그중 하나가 이 크레딧의 돈이면 그 줄의 **this is the refund for this credit** 를 누릅니다. "Nothing is sent — IMS records that this money already went back to the card."(아무것도 보내지 않고 이미 카드로 갔다고 기록만 한다) **unlink** 는 IMS 기록만 되돌립니다(까닭 필수).
- ⚠ 그런 환불이 이어지지 않은 동안 카드가 경고합니다: "This order already has a refund made directly in Shopify (below). If that is the money for this credit note, link it — do not send a new one, or the customer is refunded twice."(두 번 환불하지 않게 이어 붙인다) — 그리고 **Refund to card (Shopify)…** 가 파란 단추가 아닙니다.

**매니저 이상**
- **More ▾** › **Cancel credit note…**(구분선 아래): "Returned stock goes back out of the bins it came into. It must not be attached to anything first."(돌아온 재고는 들어온 bin 에서 다시 나간다 · 먼저 아무 데도 붙어 있지 않아야 한다) 까닭이 필수입니다.
- **detach** 는 인보이스에서 크레딧을 뗍니다.
- **Set tax rule…**: IMS 이전에서 넘어온 인보이스에서 세금 규칙 없이 나간 크레딧 노트(2026-11-14 전)에만 보입니다. 크레딧 머리에 "⚠ No tax rule — … QuickBooks cannot take it until a tax rule is set. The amounts do not change."(세금 규칙을 정하기 전엔 QuickBooks 가 받지 못한다 · 금액은 그대로) 가 뜹니다. **Set tax rule…** 을 누르고 0 % 규칙 가운데 하나를 골라 **Set tax rule** 을 누릅니다. 금액은 바뀌지 않고, 한 번 정하면 여기서 바꿀 수 없습니다. 그 뒤 [QuickBooks — 인보이스 · 크레딧 노트 보내기](#sales-quickbooks)에서 그 크레딧을 **Retry** 합니다 — 붙임은 저절로 따라갑니다.

**알아 둘 것**
- 단가와 세금은 인보이스에서 옵니다 — 적지 않습니다.
- IMS 인보이스에서 낸 크레딧의 **Other adjustment** 줄도 그 인보이스의 세율을 씁니다.
- 세금만 크레딧할 수 없습니다: "A tax-only credit note is not allowed — credit the invoice in full and issue a corrected invoice instead". 세금이 틀렸으면 인보이스 전액을 크레딧하고, 새 인보이스를 발행하고, 차액을 환불합니다.
- 발행된 크레딧 노트가 있는 인보이스는 취소할 수 없습니다 — 크레딧 노트를 먼저 취소합니다.
- **Print ▾** › **Credit note** · **Email to customer…** 는 인보이스와 같습니다([인쇄와 메일](#sales-print-email)).

<!-- SCREENSHOT: sales-credits-1 · 새 크레딧 노트 창: Products 의 Return · Back to stock · 꺼진 Restocking fee -->

<a id="sales-quickbooks"></a>
## QuickBooks — 인보이스 · 크레딧 노트 보내기
<!-- screen: qbo-send.html · BUILD 2026-11-23 · qs due v1a -->
<!-- who: accounting -->

**무엇인가**
**Integrations ▾** › **QuickBooks**(QuickBooks 권한(`qbo`) — 보기만이면 **Preview** 만 · 보내지 못함)는 북키퍼가 IMS 인보이스와 크레딧 노트를 QuickBooks 로 보내는 곳입니다. "Invoices and credit notes issued in IMS wait here until you send them to QuickBooks."(IMS 에서 발행한 문서는 보낼 때까지 여기서 기다린다) 2026-11-02 부터 발행한 문서가 저절로 여기에 옵니다. 인보이스 · 크레딧 노트는 누군가 **Send** 를 누르기 전에는 나가지 않습니다. 결제와 크레딧 붙임은 저절로 나갑니다(아래).
먼저 QuickBooks 가 연결되어 있어야 합니다(관리자가 **Settings** › **QuickBooks** 에서).

**하나 보내는 법**
1. 필터를 고릅니다: 상태(**Waiting — not sent yet**(아직 안 보냄) · **Queued** · **Blocked** · **Failed** · **Result unknown** · **Sent** · **Skipped** · **All**), 종류(**Invoices and credit notes** · **Invoices only** · **Credit notes only** · **Cancellations (void)**(취소) · **Payments**(결제) · **Credits applied to invoices**(크레딧 붙임) · **Carried-over money (before the cut-over)**(이월 돈) · **Refunds**(환불) · **Cost of goods — daily journal**(하루 원가 장) · **Supplier bills and credits**(공급처 Bill · 크레딧) · **Supplier payments**(공급처 결제) · **Supplier deposits**(공급처 선급금) · **Customers and items** · **Everything**), 날짜. "Invoice · credit number · customer" 로 찾습니다.
   찾기는 글자 수와 상관없이 됩니다(한두 글자도). 문서 번호 · 이름을 바꾸면 찾기에는 다음 날 아침부터 걸립니다(드물게 두 주까지) — 줄에 보이는 이름은 늘 지금 값입니다.
2. 줄에서 **Preview** 를 누릅니다. QuickBooks 에 적힐 그대로 보입니다: 손님 · 줄 · 세금 · 합계 · 메모 — 그리고 "Created in QuickBooks first, in the same send"(QuickBooks 에 아직 없는 손님 · 품목을 같은 보내기에서 먼저 만든다)
3. 맞으면 **Send to QuickBooks**(또는 줄의 **Send**)를 누릅니다.
4. 줄이 **Sent** 로 바뀝니다.

**여럿 한꺼번에**
줄을 체크하고(또는 **Select all on this page**) **Send selected** 를 누릅니다. "Send 5 documents to QuickBooks now?" 에 OK — 한 번에 10 장씩 보냅니다.

**결제 · 크레딧 붙임 — 저절로 나간다**
- **Payments**(결제): IMS 에 적힌 손님 결제 전부(줄 이름 **Payment** · **Void payment**). IMS 가 5 분마다 스스로 QuickBooks 로 보냅니다. **Preview** 에는 날짜 · 손님 · 금액 · 수단 · 입금 계좌 · 갚는 인보이스가 보입니다.
- **Credits applied to invoices**(크레딧 붙임): IMS 에서 크레딧 노트를 인보이스에 붙이면 IMS 가 QuickBooks 에 크레딧 노트와 그 인보이스를 잇는 $0.00 결제를 한 장 씁니다(줄 이름 **Credit applied** · 떼면 **Undo credit applied**). 이것도 5 분마다 저절로 나갑니다. **Preview** 에는 매장 · 크레딧 노트 · 인보이스 · 붙인 금액이 보입니다.
- 결제 · 크레딧 붙임은 그 인보이스가 QuickBooks 에 가기 전까지 **Blocked** 로 기다립니다. 인보이스를 보내면 몇 분 안에 따라갑니다.
- 이전 시스템에서 넘어온 인보이스의 결제 · 크레딧 붙임은 **Failed** 로 보입니다 — "Invoice 99001 was carried over from the previous system and has no QuickBooks match yet"(이전 시스템에서 넘어온 인보이스라 아직 QuickBooks 짝이 없다). 그대로 둡니다 — 그 인보이스의 짝을 지으면 나갑니다.
- 이 줄들도 손으로 **Preview** · **Send** · **Retry** · **Skip** 할 수 있습니다. **Skip** 은 까닭 필수. 보내기 전에 취소됐거나 인보이스에서 모두 떼어진 결제는 IMS 가 스스로 건너뜁니다.

**환불 — 이것도 저절로 나간다**
- 크레딧 노트를 돈으로 돌려준 환불은 QuickBooks 에 두 줄로 갑니다: **Refund**(돈이 나간 계좌에서 낸 지출 · 손님 몫은 매출채권(A/R) 줄) 와 **Refund linked to credit**(그 환불과 크레딧 노트를 잇는 $0.00 결제). 5 분마다 저절로 나갑니다. "It goes only after its Refund is in QuickBooks — send the Refund first, or pick both together."(Refund 가 먼저 · 또는 둘을 함께)
- IMS 에서 환불을 취소하면 **Undo refund link** 와 **Void refund** 가 생깁니다: "Voids the 0.00 linking payment first — the credit note opens again."(잇는 0.00 결제를 먼저 void · 크레딧 노트가 다시 열린다) 그 뒤 IMS 가 QuickBooks 의 환불을 읽어 모든 줄을 0.00 으로 만듭니다.
- 받아 둔 돈(크레딧 노트가 아닌 계정의 돈)까지 돌려준 환불은 **Failed** 로 보이고 일부도 보내지 않습니다. IMS 는 이것을 보내지 않습니다(드뭅니다 — 예: 더 낸 돈 돌려주기): QuickBooks 에 손으로 넣고, 그 줄은 메모 「QuickBooks 에 손으로 넣음」 으로 **Skip** 합니다.
- IMS 로 넘어오기 전(10/30) 결제의 환불은 이미 QuickBooks 에 있어 줄이 없습니다. 그중 하나를 IMS 에서 취소하면 **Void refund** 줄이 실패합니다 — QuickBooks 에서 직접 void 하고 줄은 **Skip** 합니다.
- 넘어오기 전 결제의 환불을 늦게 적으면 "check QuickBooks, then Retry or Skip"(QuickBooks 를 보고 Retry 또는 Skip)으로 실패합니다.
- **Carried-over money (before the cut-over)** 는 손님이 넘어오기 전에 낸 돈을 IMS 가 새 인보이스에 붙인 줄입니다(아래).

**공급처 Bill · 크레딧 · 결제**
- 종류 **Supplier bills and credits**(공급처 Bill · 크레딧 — 줄 **Supplier** · **Supplier bill** · **Supplier credit** · **Delete bill by hand** · **Bill due date**)와 **Supplier payments**(공급처 결제 — 줄 **Supplier payment** · **Void supplier payment**)에 IMS 가 공급처 쪽으로 보낼 것이 있습니다. 어느 것도 저절로 나가지 않습니다 — **Preview** 뒤 **Send** 를 누릅니다.
- **Bill due date**: 이미 QuickBooks 에 간 공급처 인보이스나 비용의 기한을 IMS 에서 바꾸면 생깁니다([지급 기한 바꾸기](02-purchasing.md#purch-invoice)). **Preview** 는 "Change the due date only."(기한만 바꾼다) — "No amount, line or tax is sent."(금액 · 줄 · 세금은 보내지 않는다) **Send** 를 누릅니다. "if QuickBooks then reports a different total, line count or tax, the job is marked to check that bill in QuickBooks."(그 뒤 QuickBooks 가 다른 합계 · 줄 수 · 세금을 알리면 그 Bill 을 QuickBooks 에서 확인하라고 표시된다)
- 공급처 결제 **Preview** 는 공급처 · 결제 방식 · 돈이 나간 계좌 · 수표 인쇄 여부 · A/P 계정 · 금액 · 환율 · 갚는 Bill 을 보입니다. QuickBooks 계좌 · 공급처 · A/P 는 QuickBooks 번호(#)로 보입니다.
- USD 공급처 결제는 환율이 먼저 있어야 합니다(CAD per 1 USD — 그 돈을 산 날의 MTFX 환율). **Purchasing ▾** › **Supplier Payments** 의 그 결제에 적으면([공급처 결제](02-purchasing.md#purch-payments)) 줄이 다시 나갈 수 있게 됩니다. Bill 의 환율을 베끼지 않습니다: Bill 은 인보이스 환율 그대로이고 차이는 QuickBooks 가 환차손익으로 적습니다.
- 조기 결제 할인이 있는 결제는 **Send** 한 번으로 나갑니다: 할인이 먼저 QuickBooks 에 공급처 크레딧(줄 **Early-pay discount credit**)으로 만들어지고 같은 결제에 붙습니다. 결제 **Preview** 에는 **discount credit** 줄("created first, in the same send" · 같은 보내기에서 먼저 만들어짐)과 합계 **Bills** · **Early-pay discount** · **Paid** 가 보입니다.
- QuickBooks 에 그대로 옮길 수 없는 결제는 "Enter this payment in QuickBooks by hand, then press Skip on this job"(QuickBooks 에 손으로 적고 이 줄을 Skip)으로 실패합니다: 세금 몫이 있는 할인 · 세금 있는 인보이스의 할인 · 비용 청구서(charge)의 할인 · 인보이스에 붙은 공급처 크레딧(초안 포함) · 붙인 금액 합이 결제와 다름 · QuickBooks 시작일 전 문서. IMS 에서 고치거나, QuickBooks 에 손으로 적고 그 줄을 **Skip** 합니다.
- 이미 QuickBooks 에 간 할인을 IMS 에서 바꾸거나 지우면 **Delete discount credit by hand** 줄이 생깁니다. QuickBooks 에서 그 공급처 크레딧을 지운 뒤 그 줄의 **Skip** 을 누릅니다.
- 그 Bill 을 QuickBooks 에서 이미 손으로 결제했으면 "QuickBooks shows only … open on bill …"(Bill 에 남은 돈이 모자람)으로 실패합니다. QuickBooks 의 손 결제를 지우고 **Retry** 하거나, 그것을 두고 IMS 줄을 **Skip** 합니다.
- 종류 · 통화가 아직 없는 계좌는 "Settings → QuickBooks matching → Refresh list (accounts), then retry" 로 실패합니다.
- 종류 **Supplier deposits**(공급처 선급금)에 줄 **Supplier deposit** · **Void supplier deposit** · **Deposit applied to bill** · **Undo deposit applied** 가 있습니다([공급처 선급금](02-purchasing.md#purch-deposits)). 이것도 저절로 나가지 않습니다.
  - **Supplier deposit**: 돈이 나간 계좌에서 Supplier Deposits 로 가는 지출(expense) · 번호 `DEP-00001`. **Preview** 에 참조 · 날짜 · 공급처 · 계좌 · 금액 · 환율이 보입니다. 적기 전에 IMS 가 QuickBooks 의 공급처 통화를 확인하고, 그 날짜 근처에 IMS 가 보내지 않은 같은 공급처 · 같은 금액의 지출이 QuickBooks 에 이미 있으면 멈춥니다 — "so the deposit is not recorded twice"(두 번 적히지 않게). 그다음 은행 피드 줄을 이 지출에 Match 합니다.
  - **Deposit applied to bill**(Bill 에 선급금 적용): 0.00 Bill Payment — "no money moves; the deposit credit pays the bill"(돈은 안 움직이고 선급금 크레딧이 Bill 을 갚는다). 선급금의 공급처 크레딧(줄 **Deposit credit (from Supplier Deposits)** · 번호 `DEP-00001-1`)은 "created first, in the same send"(같은 보내기에서 먼저 만들어짐)라 **Send** 한 번이면 됩니다. Bill 이 먼저 QuickBooks 에 있어야 합니다.
  - IMS 에서 적용을 취소하면 **Undo deposit applied**(0.00 Bill Payment 를 void — Bill 과 선급금 크레딧이 다시 열림), 그다음 **Delete deposit credit by hand** 가 생깁니다: IMS 는 QuickBooks 에서 지우지 않습니다. QuickBooks 에서 그 공급처 크레딧을 열어 지운 뒤, 그 줄의 **Skip** 을 "deleted in QuickBooks" 메모로 누릅니다. 이 순서대로 합니다 — 크레딧을 먼저 지우면 빈 0.00 Bill Payment 가 남고, IMS 가 그것을 손으로 void 하라고 합니다.
  - **Already in QuickBooks** 로 적은 선급금은 **Supplier deposit** 줄이 없습니다. 적용은 평소대로 나갑니다.
- **은행 피드(북키퍼)**: 은행 줄을 먼저 분류하지 않습니다. IMS 에서 결제를 보냅니다. 은행 줄의 짝이 **Bill Payment** 로 바뀌면 **Match** 를 누릅니다(여럿은 **Batch actions** › **Accept Selected**). QuickBooks 가 열린 **Bill** 을 짝으로 내밀면 누르지 않습니다 — 결제가 하나 더 생깁니다. 자동으로 장부에 더하는 은행 규칙은 쓰지 않습니다.

**Skip 한 줄 숨기기**
- 일부러 Skip 한 줄(예: IMS 이전에 QuickBooks 에 이미 넣은 환불)은 목록을 차지하지 않게 치워 둘 수 있습니다.
- 상태를 **Skipped** 로 고르고, 줄을 체크하고 **Hide selected** 를 누릅니다(한 줄은 그 줄의 **Hide**). 줄은 **Hidden — skipped and put away**(Skip 하고 치워 둠)가 됩니다. Skip 한 줄만 숨길 수 있습니다.
- **Show hidden (n)** 이 **Hidden** 목록을 엽니다. 거기서 줄을 체크하고 **Unhide selected**(한 줄은 **Unhide**). 숨긴 줄에는 누가 언제 숨겼는지 나옵니다.
- 숨긴 줄에서 **Retry** 를 누르면 숨김도 풀립니다.

**안 나간 줄**
- **Blocked** — 다른 것을 먼저 기다립니다. 예: 크레딧 노트는 그 인보이스가 QuickBooks 에 간 뒤에 갑니다. "Waiting:" 이 무엇을 기다리는지 알려 줍니다.
- **Failed** — **Why · result** 를 읽고 까닭을 고친 뒤(예: **Settings** › **QuickBooks matching** 에서 계정을 QuickBooks 품목에 잇기) **Retry** 를 누릅니다. 까닭 적기 필수.
- **Result unknown** — QuickBooks 가 받았는지 IMS 가 모릅니다. 먼저 QuickBooks 에 이미 있지 않은지 보고 **Retry**(또는 **Skip**).
- **Skip** — "Do not send this one to QuickBooks"(보내지 않는다). 까닭 필수(예: 「QuickBooks 에 손으로 넣었다」). 건너뛴 줄은 **Retry** 로 되살릴 수 있습니다.
- **QuickBooks 에 같은 이름** — 고객 보내기가 "QuickBooks already has a customer, supplier or employee named … — if it is the same customer, link them under Settings → QuickBooks matching; if it is a different person, give IMS customer … a Display name in Customers, then Retry" 로 실패합니다. (A) 같은 사람이면: **Settings** › **QuickBooks matching** 에서 잇습니다. (B) 다른 사람이면: IMS 고객에 **Display name** 을 주고(예: 도시를 붙임) **Retry**. 이름만 같다고 잇지 마세요 — 이메일 · 전화 · 주소가 정말 같은지 봅니다(빈 이메일 둘은 「같음」 이 아닙니다).

**예**
인보이스 99001 → **Preview** 에 CB-99001 품목을 먼저 만든다고 보임 → **Send to QuickBooks** → 줄이 **Sent**

**조심할 것**
- "Do not enter these documents in QuickBooks by hand — they would be there twice."(QuickBooks 에 손으로 넣지 마라 — 두 번 적힌다)
- 보낸 IMS 인보이스를 QuickBooks 에서 고치지 않습니다. 카드 수수료 · 결제도 IMS 에서 넣습니다.
- QuickBooks 에서 결제를 손으로 넣지 않고, 크레딧 노트를 인보이스에 손으로 붙이지도 않습니다. IMS 에 적힌 결제 · 크레딧 붙임은 IMS 가 모두 보냅니다 — QuickBooks 에도 손으로 넣으면 두 번 적힙니다.
- 건너뛰었거나 일감이 없는 인보이스의 크레딧 노트는 "Invoice 99001 was skipped — skip this credit note too, or retry the invoice first" · "Invoice 99001 has no QuickBooks job — send the invoice first" 로 실패합니다.
- QuickBooks 에 이미 간 인보이스 · 크레딧 노트를 IMS 에서 취소하면 **Cancellations (void)** 줄이 생깁니다. 다른 줄처럼 보냅니다. QuickBooks 가 크레딧 노트 void 를 거절하면 그 줄은 실패 — QuickBooks 에서 직접 void 합니다.
- 인보이스 한 장에 송장 번호가 여럿이면: QuickBooks 의 송장 칸은 31 자뿐입니다. IMS 는 첫 송장 번호를 그 칸에, 전부는 인보이스 메시지에 "Tracking: …" 로 넣습니다(오더마다 한 줄). 이 메시지는 고객에게도 보입니다.
- 실패한 인보이스를 고치고 **Retry** 를 누르면 **Queued**(대기)로 돌아갈 뿐입니다 — **Send** 를 눌러야 나갑니다.
- 본사가 낸 결제를 매장 인보이스에 붙일 때, QuickBooks 에서 그 매장이 본사의 하위 고객(Bill with parent)이 아니면 "TxnID Cannot Be Linked" 로 실패합니다. QuickBooks 에서 하위 고객으로 묶은 뒤 **Retry** 합니다.
- "QuickBooks total differs from IMS" 는 QuickBooks 가 합계를 다르게 셈했다는 뜻입니다. 문서는 QuickBooks 에 있습니다 — 거기서 확인합니다.
- 크레딧 노트의 재입고 수수료 등 계정 줄은 그 계정을 QuickBooks 품목에 한 번 이어야 합니다 — **Settings** › **QuickBooks matching**(**Freight, discount & account lines**)
- 고객이 IMS 로 넘어오기 전부터 갖고 있던 크레딧(이월 크레딧)이 새 인보이스를 갚으면 IMS 가 QuickBooks 로 보냅니다: 크레딧 메모 "OC-99001-1" 과 $0.00 결제 한 쌍입니다. 이것을 분개(Journal Entry)로 손으로 넣지 않습니다. 이미 넣었다면 QuickBooks 에서 그 분개를 **Delete**(Reverse 아님)하고, 인보이스 잔액을 확인한 뒤, IMS 줄에서 **Retry** 를 누르고 메모에 한 일을 적습니다.
- 환불은 IMS 에만 적습니다. QuickBooks 에 손으로 넣지 않습니다. 크레딧 노트를 갚는 몫은 IMS 가 보냅니다(위 **환불**). 받아 둔 돈에서 나간 환불은 실패하고 보내지 않습니다: QuickBooks 에 손으로 넣고, IMS 줄은 메모 「QuickBooks 에 손으로 넣음」 으로 **Skip** 합니다.
- QuickBooks 와 IMS 가 어긋나면 고객 잔액부터 맞춰 봅니다: QuickBooks 의 고객 미결 잔액(open balance)이 IMS 의 **Available** 과 같아야 합니다. 그 다음 QuickBooks 의 거래 목록과 audit history 를 봅니다.

<!-- SCREENSHOT: sales-quickbooks-1 · QuickBooks 목록(Waiting 필터) · Preview 창의 Send to QuickBooks -->

<a id="sales-quickbooks-cost"></a>
## QuickBooks — 판매 원가(하루 분개)
<!-- screen: qbo-send.html · BUILD 2026-11-09 · qs cost v1a -->
<!-- who: accounting -->

**무엇인가**
**Integrations ▾** › **QuickBooks** 에서 종류 **Cost of goods — daily journal** 을 고르면 **Cost days** 카드가 보입니다. "One journal entry per warehouse per day: cost of goods sold (#58) against inventory (#59), one line per sales order, adjustment, credit or transfer."(창고마다 하루 한 장의 분개 — 판매 원가 #58 ↔ 재고 #59 · SO · 조정 · 크레딧 · 트랜스퍼마다 한 줄) IMS 가 매일 밤 03:00(토론토)에 장을 만듭니다. 지금은 사람이 오래된 것부터 손으로 대기열에 넣고 보냅니다 — "a sheet waits until the one before it is in QuickBooks."(앞 장이 QuickBooks 에 가야 다음 장이 간다) 장 번호는 COGS-20261102-TOR 꼴입니다.

**하루 원가 장 보내는 법**
1. 종류 **Cost of goods — daily journal** 을 고릅니다. 거르기 줄 아래에 **Cost days** 카드가 열립니다.
2. **Sheets** 에서 장의 **Preview** 를 누릅니다. 분개 줄(계정 · 손님 · 차변 · 대변) · **By document**(지금 셈 · 앞서 보낸 몫 · 이번 장) · **Held back on this day** · **Left out on purpose** 가 보입니다. "The lines are fixed again at the moment it is sent — anything recorded later goes on the next sheet."(줄은 보내는 순간 다시 정해진다 — 그 뒤에 적힌 것은 다음 장에)
3. 창고의 가장 오래된 장에서 **Queue** 를 누릅니다(그 장에만 단추가 있습니다). 또는 **Queue all ready sheets** 로 만들어진 장 전부를 오래된 것부터 넣습니다.
4. 아래 목록에 **Cost day** 줄이 생깁니다. **Preview** → **Send**. 장이 **sent** 로 바뀌고 QuickBooks 번호가 보입니다.
5. **Build sheets now** 는 어제까지 빠진 장을 바로 만듭니다(밤 실행도 같은 일을 합니다).

**보류(Held back)**
- 문턱("Adjustment limit: … per adjustment")을 넘는 재고 조정은 정할 때까지 안 나갑니다: **Send**(다음 원가 장에 실림) · **Never**(예: 회계사가 연말에 처리하는 write-off). 까닭 필수. **Undo** 는 결정을 지웁니다.
- 입고 · 공급처 원가 변동도 보류입니다 — "they open with the supplier bill round — nothing to do here."(공급처 청구서 차례에 열린다 — 여기서 할 일 없음)

**안 나간 장**
- **on hold** — "Cost days are on hold." 장을 만든 뒤 원가 레이어가 다시 만들어졌습니다. 확인하고 풀기(**Review the rebuild** → **Release**) 전에는 더 나가지 않습니다. IMS 관리자에게 알립니다.
- **result unknown** — IMS 가 보냈지만 답을 못 받았습니다. IMS 가 먼저 QuickBooks 를 찾아봅니다: 같은 번호 · 같은 차변 합의 분개가 하나 있으면 sent 로 적습니다. 금액이 다르면 **result unknown** 그대로 두고 그렇다고 적습니다. 그때 **Resolve**: "It is in QuickBooks — journal entry Id …"(QuickBooks 에 있다 — 분개 Id) 또는 "It is not in QuickBooks — send it again"(없다 — 다시 보냄). 무엇을 확인했는지 적습니다.
- **failed** — 메모를 읽습니다. 예: "queue the earlier sheet first"(앞 장을 먼저 넣어라).
- 장 안의 SO 손님이 아직 QuickBooks 에 없으면 원가 장은 **Blocked** 로 기다립니다. 원가 장에서 **Send** 를 누르면 그 손님을 먼저 만듭니다.
- **empty** — 그날 보낼 것이 없습니다.

**조심할 것**
- 판매 원가 분개를 QuickBooks 에 손으로 넣지 않습니다 — 두 번 적힙니다. QuickBooks 는 같은 분개 번호를 두 번 받으므로 IMS 가 보내기 전에 찾아봅니다.
- 원가 장 분개를 QuickBooks 에서 지우거나 고치지 않습니다. 같은 번호가 둘 서 있으면 하나만 남기고 IMS 에서 그 장을 **Resolve** 합니다.
- "Opening-cost corrections and the trucks carried over from before the cut-over are never sent."(기초 원가 바로잡기 · 넘어오기 전 트럭은 보내지 않는다)

<!-- SCREENSHOT: sales-quickbooks-cost-1 · Cost days 카드(Sheets · Queue · Held back) · Cost day 미리 보기 창 -->

<a id="sales-freightcom"></a>
## Freightcom — 쉽먼트 보드
<!-- screen: freightcom.html · BUILD 2026-11-10 · fcb v1 -->
<!-- who: office, warehouse, accounting -->

**무엇인가**
**Integrations ▾** › **Freightcom** 은 IMS 에서 Freightcom 으로 예약한 모든 쉽먼트를 보여 줍니다: 픽업됨 · 가는 중 · 배송됨 · 문제 — 그리고 돈을 볼 수 있는 직원에게는 Freightcom 이 청구한 금액과 남은 한도.

**누가 무엇을 보나**
- 목록: 판매나 풀필먼트를 볼 수 있거나 운임 예약을 할 수 있는 직원. 자기가 일하는 창고만.
- 금액 · 청구 · 한도: freight booking 권한 또는 purchasing(쓰기)이 있는 직원. purchasing 보기만으로는 돈이 안 보입니다.

**어떻게**
1. 위에 Freightcom 계정마다(토론토 · 에드먼턴) 한도 중 남은 금액 · 쓴 금액 · 아직 낼 인보이스가 나옵니다. "Pay on the Freightcom site."(결제는 Freightcom 사이트에서) — IMS 는 보여 주기만 하고, 결제는 Freightcom 사이트에서 등록한 카드로 합니다.
2. 탭을 고릅니다: **All** · **On the way**(가는 중) · **Needs a look**(볼 것) · **Delivered** · **Cancelled**. 오더 번호 · 고객 · 운송장 · 거래 번호로 찾습니다. 아직 가는 중인 쉽먼트는 날짜와 상관없이 늘 나옵니다.
3. 줄을 누르면 열립니다: 추적 기록(최신 먼저) · 견적 대비 청구 · **Check status** · 필요하면 **Mark cancelled in IMS**.

**줄의 표시**
- **Late**(늦음) — 예상일 다음 날까지 배송되지 않음(픽업일 + 운송사 영업일 · 주말은 건너뜀 — 공휴일은 세지 않음).
- **Exception** — Freightcom 이 IMS 가 모르는 상태를 줌.
- **Cancelled on Freightcom** — Freightcom 사이트에서 취소됨. 누군가 **Mark cancelled in IMS** 를 누를 때까지 IMS 에는 예약됨으로 남습니다.
- **Pickup not scheduled** — [Ship & invoice](#sales-ship-invoice) 를 봅니다.
- **Extra charge**(추가 요금) — Freightcom 이 견적보다 더 청구함(세전 · 예: 아무도 요청하지 않은 inside delivery 요금). 요금 이름은 Freightcom 의 것 그대로입니다.
- **Billed after cancel**(취소 뒤 청구) — "Cancelled in IMS, but Freightcom billed it — ask Freightcom for a credit."(IMS 에서 취소했는데 Freightcom 이 청구함 — Freightcom 에 크레딧을 요청)

**알아 둘 것**
- IMS 는 쉽먼트마다 상태를 3 시간마다 스스로 읽고(배송 출발이면 1 시간마다), 쉽먼트가 끝나거나 예약 뒤 30 일이 지나면 멈춥니다. 청구 · 한도는 하루 네 번 읽습니다.
- Freightcom 사이트에서 손으로 한 예약은 이 목록에 없습니다.

<!-- SCREENSHOT: sales-freightcom-1 · Freightcom board with the account cards and the Needs a look tab -->

<a id="sales-web-orders"></a>
## 웹 오더
<!-- screen: shopify-orders.html · BUILD 2026-12-10 · wo stg v1 · dk1 ; so.html · BUILD 2026-12-10 · so stg v1 · dk2 -->
<!-- who: office -->

**무엇인가**
웹 숍의 오더는 저절로 들어옵니다. IMS 가 1 분 안에 하나하나 판매 오더로 만듭니다. **Sales ▾** › **Web Orders** 에 들어온 것과 사람이 봐야 할 것이 보입니다.

**상태**

| 상태 | 뜻 |
|---|---|
| Waiting | "Ready — the system makes the sales order within a minute"(1 분 안에 판매 오더를 만든다) |
| Needs review | "The system stopped — pick what it could not decide"(시스템이 멈췄다 · 정하지 못한 것을 골라라) |
| Done | "Sales order made"(판매 오더를 만들었다) |
| Error | "The system could not make the sales order"(만들지 못했다) |
| Cancelled | "Cancelled in Shopify"(Shopify 에서 취소) |

**어떻게 — Needs review**
1. **Needs review** 로 필터하고 오더를 엽니다.
2. 고객: 맞는 고객을 누르거나, **Pick the customer…** / **Another customer…** 로 찾습니다. "The next orders from this Shopify customer will go to this customer by themselves."(이 Shopify 고객의 다음 오더는 저절로 이 고객으로 간다)
3. 라인: "Type the right SKU, or tick leave out. The order is made without left-out lines."(맞는 SKU 를 적거나 leave out 을 체크 · 뺀 라인 없이 만든다) **Save line choices** 를 누릅니다.
4. 오더가 **Waiting** 으로 돌아가고, 1 분 안에 판매 오더가 만들어집니다.
- `shopify` 권한을 write 로 가진 매니저 이상: **Process waiting now** 를 누르면 기다리지 않고 바로 합니다.

**Needs review — 닮은 고객이 있을 때**
IMS 는 웹 오더로 새 고객을 만들기 직전에 같은 사람일 수 있는 고객을 찾습니다. 전화가 같거나, 이름이 같거나, 이름이 비슷하면서 도시나 우편번호 앞 세 자리가 같은 고객이 있으면 새 고객을 만들지 않고 오더를 멈춥니다: "… existing customer(s) look like "…" (same phone, same name, or a similar name nearby) — pick the customer, or create it as a new customer"(닮은 고객이 있다 · 고객을 고르거나 새 고객으로 만든다)
1. 닮은 고객마다 단추가 있고 겹친 까닭이 붙습니다 — "same phone"(같은 전화) · "same name"(같은 이름) · "similar name nearby"(가까운 곳의 비슷한 이름). 같은 사람이면 그 단추를 누릅니다. 이 Shopify 고객의 다음 오더는 저절로 그 고객으로 갑니다.
2. **inactive** 가 붙은 고객은 고를 수 없습니다: "Inactive customer — turn it on in Customers first, then pick it here"(비활성 고객 · Customers 에서 먼저 켜고 여기서 고른다). **Customers** 에서 켠 뒤 돌아와 고릅니다.
3. **Another customer…** 는 모든 고객에서 찾습니다.
4. 정말 새 사람이면 **Create as new customer…** 를 누릅니다. 창에 Shopify 의 이름 · 이메일 · 전화 · 도시 · 우편번호와 닮은 고객들이 보입니다. "Your name is kept on the order as the person who confirmed this."(누른 사람의 이름이 오더에 남는다) **Create new customer** 를 누르면 오더가 평소대로 이어집니다.
- 웹 오더가 멈춰 있는 동안(판매 오더 없이 Waiting · Needs review · Error) 그 수량은 웹 숍에 보이는 재고에서 빠집니다 — 두 번 팔리지 않게. 판매 오더가 만들어지면 그 오더의 예약이 이어받습니다.


**Needs review — 같은 이메일이 다른 웹 숍 고객에게 있을 때**
IMS 는 웹 오더의 이메일을 그 웹 숍 쪽 고객하고만 맞춥니다: aonebeauty.com 오더는 **AONE** 고객과, asung.ca 오더는 그 밖의 가격 등급 고객과. 이메일이 다른 숍 쪽 고객에게만 있으면 그 고객을 쓰지 않고 오더를 멈춥니다: "… customer(s) on the other store's price tier use the email … — attach this order to one of them, or create a new customer for this store"(다른 숍 가격 등급의 고객이 이 이메일을 쓴다 · 그 고객에 붙이거나 이 숍의 새 고객을 만든다)
1. 카드 맨 앞에 그 이메일의 고객이 "same email, other store"(같은 이메일 · 다른 숍)와 가격 등급을 달고 나오고, 그 뒤에 닮은 고객이 나옵니다. 다른 숍 고객과 이미 이어진 고객에는 "linked to … on the other store"(다른 숍의 …와 이어짐)가 붙습니다([고객 찾기 · 더하기](#sales-customers) 참고).
2. 물어봅니다: 이 오더에 그 고객의 가격 · 할인 · 결제 조건을 써도 되나? 대개는 아닙니다 — 두 웹 숍에서 사는 사람은 숍마다 고객이 하나씩입니다. 이메일이 같아도 정상입니다.
3. 이 숍의 고객을 따로 만들려면 **Create as new customer…** 를 누릅니다. 창에 새 고객이 받을 가격 등급이 보입니다: "Use this when this person needs a separate customer for this store — the customer with the same email belongs to the other store."(이 숍의 고객이 따로 필요할 때 · 같은 이메일 고객은 다른 숍 것)
   - "Is this the same person as the other store's customer?"(다른 숍 고객과 같은 사람인가?) 아래는 처음에 **No — not the same person**(같은 사람 아님)이 골라져 있습니다. 같은 사람이면 **Same person as** *이름* (*등급*) **— make a separate customer for this store and link the two**(이 숍의 고객을 따로 만들고 둘을 잇는다)를 고릅니다. "Linking only marks them as the same person — prices, balances and payment terms stay separate."(잇기는 같은 사람 표시뿐 · 가격 · 잔액 · 결제 조건은 따로)
   - **Create new customer** 를 누릅니다. 이었으면 "New customer made and linked to … on the other store."(새 고객을 만들고 다른 숍의 …와 이었다)가 나옵니다. 두 고객 모두 **Other store** 줄에 보입니다.
4. 그 고객이 정말 이 숍의 오더도 받아야 할 때만 그 고객을 누릅니다. 창이 경고합니다: "This customer is on the other store's price tier. All later orders from this Shopify account will go to this customer too — its prices, discounts and payment terms."(다른 숍 등급의 고객 · 이 Shopify 계정의 뒤 오더가 모두 이 고객의 가격 · 할인 · 결제 조건으로 간다)
- **Another customer…** 는 모든 고객에서 찾습니다.

**경고**
웹 오더나 그 판매 오더에 경고가 붙을 수 있습니다. 경고 글이 할 일을 말합니다. 끝나면 **Mark checked** 를 누릅니다. **Reopen** 은 다시 엽니다. 자주 보는 것:
- "Discount differs from IMS rules" · "List price differs from IMS" — Shopify 가격을 지킵니다.
- "Freight not added (decided at shipping)" — **Ship & invoice** 때 넣습니다.
- "Not confirmed — needs a fix on the sales order"(확정 안 됨 · 판매 오더를 고쳐야 함)
- "Cancelled in Shopify — check the sales order"(Shopify 에서 취소 · 판매 오더 확인)
- "Refunded in Shopify — make a credit note in IMS if needed"(Shopify 에서 환불 · 필요하면 IMS 크레딧 노트)
- "Paid in Shopify, but IMS will not ship part of it — refund that part in Shopify"(그 몫을 Shopify 에서 환불) — 확인 표시에 메모가 필요합니다.
- "Pickup order — no province for tax; pick a tax rule on the sales order"(판매 오더에서 세금 규칙을 고른다)
- "Changed in Shopify after the sales order was made"(판매 오더를 만든 뒤 Shopify 에서 바뀜)
- "Customer had overdue invoices when the order came in — the order was not stopped; ask about payment"(들어올 때 고객에게 연체 인보이스가 있었다 — 오더는 막지 않았다 · 결제를 물어본다)

Shopify 로 보내는 배송 · 세금:
- "Shipping was not sent to Shopify after 5 tries — check the order in Shopify"(5 번 해도 배송을 Shopify 로 못 보냄) — 그 아래 작은 줄이 "last error: not linked: …" 이고 "— do not fulfill it again in Shopify · ask IT" 로 끝나면 **Shopify 에서 출고하지 않습니다**. Shopify 에 IMS 가 이 판매 오더에 안전하게 이을 수 없는 출고가 이미 있습니다(예: 같은 송장이 다른 브랜치에). 다시 출고하면 두 번 나갑니다. IT 에 문의합니다.
- "Split order tax differs from Shopify"(나뉜 오더의 세금이 Shopify 와 다르다) — 웹 오더가 판매 오더 둘 이상으로 나뉘었고, 그 인보이스들의 세금이 Shopify 주문 세금과 0.05 넘게 다릅니다(줄에 IMS 세금 · Shopify 세금 · 판매 오더가 보입니다). IMS 는 인보이스에서 맞추지 않았습니다. IT 에 문의합니다.

배송 · 픽업([픽업 오더와 추적번호](#sales-pickup)):
- "No delivery choice from checkout — handled as Shipping; check the order note"(결제 화면의 배송 선택이 없다 — 배송으로 처리 · 오더 메모 확인) — 고객이 고른 배송 방식 없이 들어와 IMS 가 배송으로 처리했습니다. 고객 메모를 읽고, 픽업을 원하면 판매 오더에서 창고와 운송사를 바꿉니다.
- "Pickup branch differs from the customer's region — order confirmed as chosen; check with the customer"(픽업 브랜치가 고객 지역과 다르다 — 고른 대로 확정 · 고객에게 확인) — 예: 온타리오 고객이 **Pickup - Edmonton** 을 골랐습니다. 고객에게 물어봅니다. 맞으면 **Mark checked**. 잘못 누른 것이면 **Unconfirm** → **Change warehouse** → **Confirm**.
- "Pickup order held for review — not confirmed; check branch, ship-to and tax, then Confirm"(픽업 오더 검토 대기 — 확정 안 됨 · 브랜치 · 배송지 · 세금을 보고 Confirm) — Shopify 에서 픽업으로 들어왔는데 맞지 않는 오더입니다: 픽업 브랜치가 고객 지역이 아니거나, 고객의 주를 모르거나, 배송 주소도 있거나, 배송 선택과 어긋납니다. 판매 오더는 초안으로 남습니다. 판매 오더에서 브랜치 · 배송지 · 세금을 고치고 **Confirm** 을 누른 뒤 **Mark checked**.
- "Pickup order — the web pickup carrier is not set or is switched off; carrier left empty"(웹 픽업 운송사가 없거나 꺼져 있다 — 운송사 비움) — 판매 오더에서 운송사 **Pickup** 을 고르고 매니저에게 알립니다.
- "Cart delivery choice differs from the order note — IMS used the cart choice"(장바구니의 배송 선택이 오더 메모와 다르다 — IMS 는 장바구니 선택을 썼다) — 메모를 읽고, 고객이 다른 쪽을 원했으면 판매 오더에서 창고와 운송사를 바꿉니다.

취소([오더 취소](#sales-cancel)):
- "Cancelled in IMS — Shopify order still open because money was taken; settle the money first"(IMS 에서 취소 — 돈을 받아서 Shopify 오더는 열린 채 · 돈부터 정리)
- "Not cancelled in Shopify — IMS cancelled this order but could not cancel it in Shopify; cancel it there by hand"(Shopify 에서 취소 안 됨 — Shopify 에서 손으로 취소) — Shopify 에서 직접 취소하는 것은 이때뿐입니다.
- "Not received from Shopify — IMS could not read this order, so what IMS shows may be out of date; ask IT"(Shopify 에서 못 읽음 — IMS 화면이 낡았을 수 있다 · IT 에 문의)

회사(B2B) 오더 — 회사 계정이 자기 카탈로그 가격으로 넣은 오더:
- "Price differs from the IMS catalog price — the Shopify price was kept; check this line"(IMS 카탈로그 가격과 다르다 — Shopify 가격을 지킴 · 이 라인 확인)
- "Customer's own IMS price is lower than the catalog price — the lower IMS price was used"(고객의 IMS 가격이 더 낮아 그 가격을 썼다) — 할 일은 없습니다. 알려 주는 것입니다.
- "B2B order — IMS could not tell which catalog this customer is on; prices were checked the old way"(고객의 카탈로그를 몰라 예전 방식으로 가격을 봤다)
- "Order from an account that is not a company — prices are not the company catalog; check prices, then Confirm"(회사가 아닌 계정의 오더 — 회사 카탈로그 가격이 아니다 · 가격을 보고 Confirm) — 가격을 보고 **Confirm** 을 누를 때까지 판매 오더는 초안으로 남습니다.

**판매 오더에서**
웹 오더의 판매 오더에는 **Shopify** 꼬리표와 Shopify 내용 카드가 있습니다. **Paid in Shopify** 도 거기 있습니다.

**조심할 것**
- 웹 오더 자체는 여기서 고치지 않습니다. 판매 오더에서 고칩니다.
- 라인에는 Shopify 할인이 그대로 남습니다.

<a id="sales-web-order-changes"></a>
## 웹 오더 고치기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; shopify-orders.html · BUILD 2026-11-01 · wo v4f -->
<!-- who: office, sales -->

**무엇인가**
웹 오더는 원칙적으로 고치지 않습니다. 취소하고 다시 넣거나, 고객이 오더를 하나 더 넣습니다. 그래도 고쳐야 할 때의 규칙입니다. 짧게는: 줄이는 것은 IMS 에서, 더하는 것은 새 웹 오더로.

**Shopify 에서 고친 것은 안 내려옵니다**
- 판매 오더가 생긴 뒤 Shopify 에서 고친 것(라인 추가 · 수량 변경 · 라인 빼기)은 IMS 로 오지 않습니다. 판매 오더는 그대로이고 웹 오더에 "Changed in Shopify after the sales order was made"(판매 오더를 만든 뒤 Shopify 에서 바뀜) 경고가 뜹니다. 판매 오더에서 고칩니다.
- 예외는 Shopify 취소 하나입니다. 판매 오더를 아무도 건드리지 않았고 아직 초안이거나 확정 상태면 IMS 가 저절로 취소합니다. 아니면 "Cancelled in Shopify — check the sales order" 가 뜨고, 직접 취소합니다.

**줄이기 — IMS 에서**
- 판매 오더에서 수량을 줄이거나 라인을 뺍니다. 오더가 닫힐 때 IMS 가 Shopify 오더에서도 뺍니다. 이때 Shopify 는 고객에게 메일을 보내지 않습니다.
- 직원이 판매 오더를 고친 뒤에는 나중의 Shopify 취소가 저절로 되지 않습니다. 판매 오더를 직접 확인합니다.

**더하기 — 새 웹 오더 뒤 Merge**
- IMS 에서 수량을 늘려도 Shopify 는 늘지 않습니다. Shopify 는 고객이 거기서 주문한 수량까지만 발송 처리하고, 나머지는 IMS 에서만 나갑니다.
- IMS 에서 더한 제품은 Shopify 오더에 들어가지 않고 Shopify 발송에도 없습니다.
- 고객이 더 원하면 새 웹 오더를 넣어 달라고 합니다. IMS 가 새 판매 오더를 만듭니다. 두 오더가 같은 고객이고 둘 다 열려 있으면 **Merge** 합니다([오더 나누기 · 합치기](#sales-divide-merge)). 발송은 원래 Shopify 오더마다 따로 갑니다.

**Release 뒤**
- 이미 창고로 보낸 오더는 먼저 **Recall from WMS** 로 되돌립니다([오더 되돌리기](#sales-undo)). 창고가 픽킹 중이면 단추가 회색입니다 — 창고 매니저에게 먼저 돌려 달라고 합니다.
- Recall from WMS → 고치기 → 다시 Release to WMS 는 IMS 만 바뀝니다. Shopify 는 위 규칙 그대로입니다.

**예**
고객 A 가 웹 스토어에서 SKU-99001 을 10 개 주문했다가 6 개로 줄이고 싶어 합니다. SO-99001 을 열어 라인을 6 으로 고치고 출고합니다. 오더가 닫히면 Shopify 오더도 6 이 됩니다. 고객 A 가 SKU-99002 를 2 개 더 원하면: 새 웹 오더가 SO-99002 로 들어오고, SO-99001 이 아직 열려 있으면 둘을 합칩니다.

**조심할 것**
- 더 원하는 제품을 원래 판매 오더에 손으로 넣지 않습니다. Shopify 오더에는 없는 채로 IMS 에서만 나가게 됩니다.
- 웹 라인의 Shopify 할인은 그대로 남습니다. 수량을 바꿔도 할인은 같습니다.
- 카드로 낸 웹 오더의 돈은 크레딧 노트의 **Refund to card (Shopify)…** 로 돌려줍니다 — [크레딧 노트](#sales-credits).

<a id="sales-shopify-accounts"></a>
## Shopify Accounts(Shopify 계정 정리)
<!-- screen: shopify-accounts.html · BUILD 2026-12-07 · sa v5 ; ims-auth.js · BUILD nav v33 -->
<!-- who: office, sales, manager -->

**무엇인가**
IMS 는 도매 고객마다 asung.ca Shopify 숍에 회사(company)를 만들어, 그 고객의 로그인이 자기 가격을 보게 합니다. **Sales ▾** › **Shopify Accounts** 에는 이 회사 동기화가 스스로 정하지 못한 것과, 웹사이트에서 들어온 도매 신청이 보입니다. 탭은 둘이고 탭마다 남은 수가 붙습니다: **Accounts to sort**(정리할 계정) · **Applications**(신청).

**누가**
`sales` 권한이 있으면 봅니다. 잇기 · 새로 만들기 · 두기 · 승인 · 거절은 `sales` 를 write 로 가져야 합니다. 가격 등급 바꾸기 · 꺼진 고객 다시 켜기는 매니저가 **Customers** 에서 합니다 — 화면에 "Manager needed"(매니저 필요)가 나옵니다.

**Accounts to sort**
위 줄이 수를 셉니다: "… to sort"(정리할 것) · 둔 것 · 규칙으로 빠져 세기만 하는 것(직원 계정 · wholesale 태그 없는 계정). "Sort every row before the B2B switch-over — then each wholesale customer on Shopify has a company and keeps seeing prices."(B2B 바꾸는 날 전에 모두 정리 · 그러면 도매 고객마다 회사가 있어 계속 가격을 본다)
1. **Reason**(이유)으로 필터하거나 **Name · email** 로 찾습니다. **Show set aside** 는 둔 줄도 보입니다. **Clear** 는 필터를 지웁니다.
2. 줄을 누릅니다. 상세 맨 위에 할 일이 나오고, 그 아래 고객이나 Shopify 계정, 고를 고객들이 나옵니다.
3. 이유가 말하는 대로 합니다:

| 이유 | 할 일 |
|---|---|
| Email on several customers | 이 로그인이 주문할 대표 고객 하나를 고릅니다 — **Link to this customer…**. 체인은 본사가 맨 위입니다. |
| Email on an inactive customer | 매니저: **Customers** 에서 그 고객을 다시 켭니다. 또는 다른 켜진 고객에 잇습니다. |
| Looks like an existing customer | 아래 참고. |
| Account has no email · Account has no name · Customer could not be made | **Link to a customer…** 로 찾아 잇습니다. 이름 없는 가입은 Shopify 에 이름을 채우면 다시 시도합니다. |
| Not on a wholesale tier | 매니저: 도매 고객이면 **Customers** 에서 가격 등급을 바꿉니다. 아니면 줄을 둡니다. |
| Address incomplete · No address · Province not recognised · Country not recognised | **Customers** 에서 주소를 고칩니다(예: ON · AB · QC). |
| Customer inactive | 매니저: 아직 사는 고객이면 **Customers** 에서 다시 켭니다. |
| Payment term not matched · No catalog for the tier · No market for the tier | IT 에 묻습니다. |

4. 이을 때 창이 그 계정이 누구 것인지 말합니다: "At the switch-over this account orders for that customer — that customer's prices and payment terms."(바꾸는 날부터 이 계정은 그 고객의 가격 · 결제 조건으로 주문한다) **Link** 를 누르면 줄이 목록에서 빠집니다.

**Looks like an existing customer(이미 있는 고객 같다)**
가입 계정으로 새 고객을 만들려는데 IMS 에 이미 있는 고객 같을 때입니다. 후보마다 까닭이 붙습니다: "same phone"(같은 전화) · "same name"(같은 이름) · "similar name nearby"(가까운 곳의 비슷한 이름) · "same postal code"(같은 우편번호) · "same email, other store"(같은 이메일 · 다른 숍).
- 같은 고객이면 **Same customer — link…** 를 누릅니다.
- "same email, other store" 에 등급 **AONE** 이 붙으면 그 고객은 aonebeauty.com 고객입니다. 도매 가입은 다른 고객입니다 — 그 고객에 잇지 않습니다.
- 새 사업체면 **It is a new business — create as new customer…** → **Create as new** 를 누릅니다. "The next company sync makes a new IMS customer (Wholesale · 0 %) from it."(다음 회사 동기화가 새 도매 고객을 만든다)

**두기 · 되돌리기**
- **Set aside…**(두기) — "nothing changes for this account; the row leaves the list and no Shopify company is made"(아무것도 안 바뀌고 줄만 빠진다 · 회사는 안 만든다). **Why**(까닭)는 적지 않아도 됩니다. **Show set aside** 를 켜면 **Bring back…** 으로 다시 목록에 넣습니다(이유가 아직 맞으면).
- **Undo a link…**(잇기 되돌리기) — 잘못 이은 것. Shopify 고객 링크(또는 번호)를 붙여 넣고 **Check** → **Undo the link** 를 누릅니다. "Only a link made by staff can be undone, and only before the account is added to a company in Shopify."(직원이 이은 것만 · Shopify 에서 회사에 붙기 전에만)

**Applications(신청)**
웹사이트 양식으로 들어온 도매 신청입니다. 위 줄에 "… to decide"(정할 것) · 먼저 볼 것 · "Read from Shopify every 10 minutes · last …"(10 분마다 Shopify 에서 읽음)가 나옵니다.

| 상태 | 뜻 |
|---|---|
| Waiting | 새 신청. 새 고객으로 또는 이미 있는 고객에 이어 승인하거나, 거절합니다. |
| Check first | IMS 에 이미 있는 고객 같거나, 회사에 위치가 둘 이상입니다. 보이는 고객을 보고 정합니다. |
| Approved | IMS 고객이 만들어지거나 이어졌고, Shopify 회사가 IMS 내용을 가졌습니다. 로그인은 바꾸는 날 회사가 다 이어진 뒤 가격을 봅니다. |
| Rejected — deleting soon | 거절 10 ~ 20 분 뒤 Shopify 에서 회사를 지웁니다. 그 전까지 되돌릴 수 있습니다. |
| Rejected | 거절하고 Shopify 에서 지웠습니다. 다시 신청하면 새 신청이 생깁니다. |
| Gone from Shopify | 누가 정하기 전에 Shopify 에서 회사를 지웠습니다. |

1. 상태를 고르거나(탭을 열면 **Waiting (to decide)**) **Company · contact · email** 로 찾고, 신청을 누릅니다.
2. **Decide** 아래: **Approve as a new customer…**(새 고객으로 승인) · **Connect to an existing customer…**(있는 고객에 잇기) · **Reject…**(거절). **Customers in IMS that look alike** 아래 **Same customer — connect…** 는 그 고객에 잇습니다.
3. **Approve as a new customer…** — 틀린 칸을 먼저 고치고("IMS is the master, so the corrected values go to Shopify" · IMS 가 기준이라 고친 값이 Shopify 로 간다) **Check** → **Approve** 를 누릅니다. **Send approval email — how to sign in, payment and our terms (goes out once the account is open in Shopify)**(승인 메일 · 로그인 방법 · 결제 · 조건 · Shopify 에서 계정이 열리면 나감)는 처음에 켜져 있습니다. 결과 창이 Shopify 에 간 것을 말합니다. "Shopify was not updated" 가 나오면 신청에서 **Sync again** 을 누릅니다.
4. **Connect to an existing customer…** — 고객을 찾아 **Connect** 를 누릅니다. "The company in Shopify takes that customer's name, address and payment terms from IMS — the application's own details are not used."(Shopify 회사는 그 고객의 이름 · 주소 · 결제 조건을 IMS 에서 받는다 · 신청서 내용은 안 쓴다) **Send approval email — tick it if this person is waiting to hear from us (off when they already order with us)**(연락을 기다리는 사람이면 켠다 · 이미 우리와 주문하는 사람이면 끈다)는 처음에 꺼져 있습니다.
5. **Reject…** — **Why** 는 적지 않아도 됩니다("kept in IMS" · IMS 에 남는다). **Send decline email — a short note that we can't approve it now (your reason above is never included). Untick for a duplicate.**(거절 안내 · 지금은 승인할 수 없다는 짧은 글 · 위의 까닭은 절대 안 실린다 · 중복이면 끈다)는 처음에 켜져 있습니다 — 이메일이나 계정에 이미 승인된 계정이 있으면 꺼져 있습니다. **Reject** 를 누릅니다. 지우기가 시작되기 전까지 **Undo the rejection…** 으로 되돌립니다.
- "This email or Shopify account already has an approved account" — 대개 로그인 대신 다시 신청한 고객입니다. 중복으로 거절하고 승인된 계정으로 로그인하라고 알려 줍니다.
- Shopify 에서 위치가 둘 이상인 회사: IMS 는 첫 위치만 잇습니다. Shopify 에서 회사를 본 뒤 체크 칸을 켭니다.

**새 고객으로 승인 — 세 경우**
**Check** 를 누르면 IMS 가 신청 이메일과 닮은 고객을 찾습니다:
1. **이 숍 쪽 고객이 같은 이메일을 쓴다** — 새 고객 승인이 거부됩니다: "The application's e-mail already belongs to … — connect the application to that customer instead, or reject it as a duplicate — nothing was saved"(이미 그 고객의 이메일 · 그 고객에 잇거나 중복으로 거절 · 저장 안 됨). **Connect to an existing customer…** 를 쓰거나 중복으로 **Reject…** 합니다.
2. **이메일은 다르지만 이름 · 전화 · 동네가 닮았다** — "Looks like a customer already in IMS"(이미 있는 고객 같다)와 고객들이 나옵니다. 같은 사업체면 **Connect to this customer…** 를 누릅니다. 아니면 "I checked: this is a different business — make a new Wholesale customer."(다른 사업체임을 확인했다 · 새 도매 고객을 만든다)를 체크하고 **Approve** 를 누릅니다.
3. **같은 이메일이 다른 숍 고객에게만 있다**(예: aonebeauty.com 고객) — 같은 상자에 "the same e-mail is used by a customer on the other store … Do not connect this wholesale sign-up to that customer."(다른 숍 고객이 같은 이메일을 쓴다 · 이 도매 가입을 그 고객에 잇지 마라)가 붙습니다. 그 고객에는 잇기 단추가 없습니다. "Same person as the other store's customer?"(다른 숍 고객과 같은 사람인가?) 아래에서 고릅니다:
   - **No — not the same person**(처음 값) — "I checked: this is a different business — make a new Wholesale customer." 를 체크하고 승인합니다. 또는
   - **Same person as** *이름* (*등급*) **— make a separate customer for this store and link the two** — 상자에 "A new Wholesale customer is made for this store and linked to … as the same person."(이 숍의 새 도매 고객을 만들고 …와 같은 사람으로 잇는다)가 나옵니다(**Not the same person** 은 고른 것을 되돌린다). 닮은 고객이 더 있으면 "I checked: the other look-alikes are different businesses."(나머지 닮은 고객은 다른 사업체임을 확인했다)를 체크하고 승인합니다.
   어느 쪽이든 그 사람은 숍마다 고객이 하나씩, 이메일은 같게 됩니다. 정상입니다 — 숍마다 오더가 자기 고객으로 갑니다. "Linking only marks them as the same person — prices, balances and payment terms stay separate." 이은 것은 **Customers** 의 **Other store** 줄에 보입니다.

**신청한 사람에게 가는 메일**
승인하거나 거절하면 IMS 가 신청한 사람에게 메일을 보냅니다 — 보내는 주소 ims@asung.ca · 답장은 info@asung.ca. 글은 [Settings › Documents](07-settings.md#set-documents)에서 정합니다.
- 승인 메일은 Shopify 에서 회사가 다 이어졌을 때 한 번 나갑니다 — 그때부터 손님이 로그인해 가격을 봅니다. 로그인 방법 · 결제 · 우리 조건을 알려 줍니다.
- 거절 메일은 거절이 실제로 실행될 때(**Reject** 10 ~ 20 분 뒤) 나갑니다. 적은 까닭은 절대 싣지 않습니다. 되돌린 거절에는 안 나갑니다.
- 승인 메일은 **Approve as a new customer…** · **Connect to an existing customer…** 에서만 나갑니다 — 바꾸는 날 한꺼번에 이은 계정에는 안 나갑니다.
- 숍의 메일이 꺼져 있는 동안은 체크 칸마다 "— emails are switched off for this store for now; nothing will be sent"(지금 이 숍은 메일이 꺼져 있다 · 아무것도 안 나간다)가 붙습니다. 꺼진 동안 정한 신청은 뒤에 켜도 메일이 안 나갑니다.
- 신청의 **Notice to them**(안내 메일) 줄이 결과를 보여 줍니다: "Approval email sent …" · "Decline email sent …"(시각 · 주소와 함께 보냄) · "… queued …"(대기) · 빨간 글의 실패와 까닭 · "Approval email goes out when the Shopify company is fully connected"(회사가 다 이어지면 나감) · "Decline email goes out when the rejection is carried out"(거절이 실행되면 나감) · "No email (not chosen)"(안 고름). 실패했으면 IT 에 알립니다.

**주의**
- 정리된 줄이나 신청은 저절로 목록에서 빠집니다.
- 가격 등급과 꺼진 고객은 **Customers** 에서 매니저만 바꿉니다.
- 중복 신청은 **Send decline email** 을 끕니다 — 이미 승인된 계정이 있으니 로그인만 하면 됩니다.

<a id="sales-cancel"></a>
## 오더 취소
<!-- screen: so.html · BUILD 2026-12-09 · so fc v2 · dk2 -->
<!-- who: sales, manager -->

**무엇인가**
취소는 오더를 아주 닫고 기록에 남깁니다. 확정 오더, 또는 한 번 확정된 적이 있는 초안에 씁니다. 한 번도 확정하지 않은 초안은 취소하지 않고 **Delete draft** 를 씁니다([오더 되돌리기](#sales-undo)).

**어떻게 — 매니저 이상**
1. IMS 안에 있는 확정 오더 — 또는 한 번 확정된 적이 있는 초안 — 에서 **More ▾** › **Cancel order…**(구분선 아래)를 누릅니다.
2. **Reason**(까닭 · 필수)을 적고 **Check** 를 누릅니다.
3. 결과를 읽습니다: "Orders that will be cancelled (split-off orders go with it)"(나뉜 오더도 함께 취소) — 예: SO-99001 과 SO-99001a 가 함께
4. 이 오더가 예전 오더의 백오더를 이어받았다면 **Reopen** 이나 **Keep closed** 를 고릅니다. 꼭 하나를 골라야 합니다.
5. **Cancel the order** 를 누릅니다.

**무엇이 일어나나**
- 확보한 재고가 다른 오더를 위해 풀립니다.
- 이 오더가 쓴 쿠폰은 다시 쓸 수 있습니다.
- 오더가 **Cancelled** 로 보입니다. 되돌리기는 없습니다.
- 아직 예약하지 않은 Freightcom 견적에 든 오더였다면 그 견적은 닫힙니다. 거기 든 다른 오더는 **Get freight quotes** 로 다시 견적합니다. 이미 예약된 운송은 그대로 두고, IMS 가 알림을 올립니다.

**웹 오더 — IMS 에서 취소하면 Shopify 가 따라온다**
- 웹 오더는 여기 IMS 에서 취소합니다. Shopify 에서 지우거나 취소하지 않습니다.
- 오더와 나뉜 오더가 모두 취소되고 나간 물건이 없으면, IMS 가 Shopify 오더를 저절로 취소합니다. Shopify 는 재고를 되돌리고 고객에게 메일을 보내지 않습니다.
- 고객이 이미 돈을 냈으면(Shopify 에서 paid · authorized) Shopify 오더는 열린 채로 있고 오더에 "Cancelled in IMS — Shopify order still open because money was taken; settle the money first"(돈을 받아서 Shopify 오더는 열린 채 · 돈부터 정리)가 붙습니다. 돈부터 정리합니다 — [크레딧 노트](#sales-credits).
- IMS 가 Shopify 에서 취소하지 못하면 "Not cancelled in Shopify — IMS cancelled this order but could not cancel it in Shopify; cancel it there by hand"(Shopify 에서 손으로 취소)가 붙습니다. 이때만 Shopify 에서 직접 취소합니다.

**조심할 것**
- 창고에 간 오더는 취소할 수 없습니다. 먼저 Recall 하거나 창고에 돌려 달라고 합니다([오더 되돌리기](#sales-undo)).
- 매니저가 아닌 직원에게는 **Cancel order…** 가 보이지 않습니다. 매니저에게 부탁합니다.

<a id="sales-statuses"></a>
## 상태의 뜻
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: all -->

**상태 — 배지와 필터**
배지는 오더에 붙는 색 이름표입니다. 필터는 **Sales Orders** 의 **Status** 목록입니다. 창고 화면은 [상태의 뜻(창고)](04-wms.md#wms-statuses)를 봅니다.

| 배지(색) | 필터 | 뜻 |
|---|---|---|
| Draft(회색) | Draft | 오피스가 쓰고 있다 |
| Confirmed(파랑) | Confirmed | 확정됨 — 다음: 창고로 보내기 |
| Released to WMS(보라) | With warehouse | 창고 매니저를 기다린다 |
| Working(보라) | With warehouse | 창고가 픽 · 팩 중이다 |
| Finalized(주황) | Finalized — waiting for the office | 준비됨 — 오피스가 **Ship & invoice** 할 차례 |
| Invoice cancelled(진한 주황) | — | 나갔지만 인보이스가 취소됐다 — 인보이스를 다시 낸다 |
| Fulfilled(초록) | Fulfilled | 끝 |
| Cancelled(빨강) | Cancelled | 나가지 않고 닫혔다 · 합쳐진 오더는 "merged" |

다른 필터: **Open** — 기본 · 맨 위: 끝나지 않은 것 가운데 백오더를 기다리는 오더(**Backorder** · **Backorder ended**)를 뺀 것 · **Open — with backorders**(끝나지 않은 것 전부) · **Working**(창고가 픽을 시작함) · **Draft — reprice suggested** · **Waiting for pickup** · **All**

**Customer** — **Customer — pick one** 칸에 이름 일부를 적고 목록에서 고객을 고릅니다. 그 고객의 오더만 남고, 다른 필터와 함께 걸립니다. **↓ CSV** 도 그대로 따릅니다.

**Channel** — 채널 말고도 **Web — asung.ca** · **Web — aonebeauty.com** 을 고르면 한 스토어의 웹 오더만 보입니다(웹 오더 번호 AS- · AO- 로 가름). 웹 오더에서 나뉜 오더도 함께 나옵니다. **↓ CSV** 도 그대로 따릅니다.

**배지 옆 꼬리표**
- **unpaid** · **partly paid** · **paid** · **overdue Nd** — [고객 결제와 선수금](#sales-payments)
- **waiting for pickup** · **picked up** — [픽업 오더와 추적번호](#sales-pickup)
- **reprice** — 가격이 낡았을 수 있다 · 오더를 열고 **Reprice ●**
- **split** — 다른 오더에서 나뉜 오더
- **Shopify** — 웹 오더 · **Counter** · **Service** · **POS** — 채널([POS](05-pos.md#pos-start))

**끝나기까지 걸린 날**
Fulfilled 오더에는 만든 날부터 Fulfilled 된 날까지 걸린 날이 보입니다: **same day**(초록) · 1~3 일(호박색) · 3 일 넘음(빨강)

**수량 합계**
- 오더의 **Lines** 머리에 줄 수와 **Qty** 합이 보입니다. 세트 줄(×N)이 있으면 낱개 합이 뒤에 붙습니다: "Set lines (×N) counted in single units"(세트 줄을 낱개로 셈). 나간 뒤에는 **Out** 도 보입니다. 콤보 구성품은 두 번 세지 않습니다 — 콤보 줄이 세트 수를 셉니다.
- **Ship & invoice** 미리 보기의 머리 아래 첫 줄이 **Total · N lines** 입니다(**Ordered** · **Ships** · **Short**).
- 인쇄 문서(판매 오더 · Ship Ready · 인보이스 · 배송 영수증)는 제품 표 아래에 합계 줄이 있습니다: 수량 합 · 다르면 낱개 합. 오더가 여럿인 인보이스는 오더마다도 합이 나옵니다. 크레딧 노트에는 없습니다.

**History**
오더 맨 아래에서 **Show history** 를 누르면 누가 언제 확정 · 이동 · 분할 · 합치기 · 릴리스 · 출고 · 취소했는지 보입니다 — 문서 메일도. "Recorded from 2026-11-20 — earlier steps of this order are not in this list. System = Shopify, scheduled jobs and other automatic steps."(2026-11-20 부터 기록 · 그 앞 단계는 없다 · System = Shopify · 예약 작업 · 다른 자동 단계)

<a id="sales-csv"></a>
## CSV 내려받기
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; so-invoices.html · BUILD 2026-11-27 · inv split v1 ; so-payments.html · BUILD 2026-11-21 · pay fix v1 ; so-credits.html · BUILD 2026-11-25 · cr sr v1b ; so-backorders.html · BUILD 2026-12-01 · bo mail csv v2 -->
<!-- who: office, accounting -->

**무엇인가**
대부분의 판매 화면에서 스프레드시트(CSV)를 내려받을 수 있습니다.

| 화면 | 넓은 목록 | 문서 하나 |
|---|---|---|
| Sales Orders | **↓ CSV ▾** › **Orders** · **Lines** | **More ▾** › **↓ Lines CSV** |
| Sales Invoices | **↓ CSV** · **↓ Lines CSV** | **More ▾** › **↓ Invoice CSV** |
| Customer Payments | **↓ CSV** | **More ▾** › **↓ Payment CSV** |
| Credit Notes | **↓ CSV** | **More ▾** › **↓ Credit CSV** |
| Backorders | **↓ CSV**(All backorders) · **↓ CSV ▾** › **Emails** · **Lines**(Emails 탭) | — |

- 판매 오더 라인 CSV 에는 **Customer note**(인쇄되는 고객 메모)와 **Internal comment**(인쇄 안 됨) 칸이 있습니다.

**어떻게**
1. 넓은 목록에서 필터와 검색을 맞춥니다.
2. **↓ CSV** 를 누릅니다. 필터에 맞는 행이 모두 내려받아집니다 — 화면의 한 페이지만이 아닙니다.
3. 문서 하나의 CSV 단추(**More ▾** 안)는 그 문서만 내려받습니다.

**알아 둘 것**
- 바코드와 SKU 는 엑셀에서 글자 그대로 열립니다 — 긴 숫자가 1.23E+12 로 바뀌지 않고 앞의 0 도 남습니다.
- GP(매출 이익) 칸은 `cost` 권한이 있는 사람의 **↓ Lines CSV** 에만 나옵니다.
- **Sales Orders** 는 단추 하나 **↓ CSV ▾** 에서 둘을 고릅니다: **Orders**(오더마다 한 줄) · **Lines**(오더 줄마다 한 줄 — 500 오더까지). **Status** 칸은 화면 칩과 같은 글입니다 — 확정 오더에 그 꼬리표가 있으면 **Backorder** · **Pre-order** · **On hold** · **Backorder ended**.
- **Orders** 는 오더의 돈을 인보이스 목록처럼 나눕니다: **Lines** · **Order discount** · **Freight & charges** · **Surcharge** · **Before tax** · **Tax** · **Total incl. tax** · **Currency**.
- 이 파일은 내부용입니다. 고객에게는 인쇄 문서를 보냅니다([인쇄와 메일](#sales-print-email)).

<!-- rulings: 245, 246, 277, 282, 283, 284, 298, 311, 312, 321, 322, 324, 329, 349, 357, 433, 434, 436, 437, 438, 441, 442, 443, 449, 452, 455, 467, 468, 469, 473, 484, 488, 489, 490, 507, 514, 516, 517, 526, 529, 532, 540, 541, 545, 546, 549, 590, 602, 609, 610, 612, 628, 709, 713, 714, 715, 719, 720, 723, 724, 725, 726, 727, 729, 761, 762, 768, 769, 770, 771, 843, 865, 866, 876, 877, 889, 900, 901, 948, 949, 1041, 1050, 1054, 1056, 1058, 1060, 1061, 1065, 1066, 1067, 1068, 1069, 1070, 1071, 1072, 1074, 1077, 1078, 1079, 1172, 1174, 1200, 1201, 1202, 1203, 1204, 1205, 1206, 1207, 1208, 1209, 1210, 1259, 1260, 1267, 1693, 1694, 1695, 1698, 1701, 1702, 1703, 1704, 1705, 1707, 1711, 1779, 1780, 1782, 1783, 1785, 1786, 1788, 1791, 1914, 1915, 1917, 1922, 1924, 1926, 1927, 1935, 1937, 1938, 1939, 1940, 1946, 1947, 1948, 1949, 1951, 2018, 2019, 2020, 2021, 2022 -->
