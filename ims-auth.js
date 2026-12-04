/* Asung IMS shared login module
   ─────────────────────────────────────────────
   원본: asung-wms 의 wms-auth.js (2026-09-15 복사 · IMS 용으로 고침)
   ⚠️ 복사본이다. WMS 쪽을 고쳐도 여기 따라오지 않는다 — 반대도 같다.
      복사로 간 이유: IMS 는 다른 Supabase 프로젝트라 URL·anon key·사용자 표가 전부 다르다.

   IMS 용으로 바뀐 곳 넷 (정본 docs/design/po-module.md §10-h)
     ① 설정            WMS_CONFIG → IMS_CONFIG (Asung-IMS)
     ② 신원 조회       wms_staff → ims_staff · ⭐ .eq("auth_user_id", user.id)
                       ⚠️ 이메일이 아니라 auth.uid() 로 잇는다 — 이메일이 바뀌어도 안 끊어지고
                          대소문자 문제가 없다(WMS 가 겪은 함정)
     ③ 활성 판정       data.active → data.is_active  ⚠️ 안 고치면 undefined 라 비활성 계정이 통과한다
     ④ perms 기본값    WMS 는 없으면 ["split","admin","staff"] → IMS 는 [] (권한을 기본으로 주지 않는다)

   ⭐ 판정은 DB 한 곳 — ims_access() (2026-09-17 · 리시빙 ③ 차수 · 마이그레이션 20260917230000)
     로그인 뒤 RPC 한 번: { role, name, modes:['wms','ims'…], screens:{purchasing|master|receiving|staff: 'write'|'read'|null}, warehouses: null(전부)|[uuid…] }
     · 화면은 role·perms 를 직접 가르지 않는다(role 이 넷이 됐다 — 예전 코드는 'manager' 만 알았다).
     · 메뉴·탭 노출 = screens[값] 이 null 이 아니면 보인다('read' 도 보인다 — 읽기 전용으로 들어간다).
     · RPC 가 실패하거나 null 이면 로그인을 막는다 — 조용히 전부 열지 않는다.
     · 화면이 쓰는 법: me.access (콜백의 me 에 실려 온다) 또는 imsAuth.access · imsAuth.canWrite('purchasing') · imsAuth.canView('master')
       ⚠️ me 의 기존 칸(role·perms·name …)은 그대로다 — 화면들의 me.role === 'admin' 은 깨지지 않는다.

   ⭐⭐ 레이아웃 (2026-09-30 · lay-1 · 판정 149 ~ 167) — 이 파일이 모든 화면의 <header> 에 그려 넣는다. 화면 파일은 안 고쳤다.
     · 헤더 왼쪽 = 로고(asung-logo-dark.png · .brand 자리) + 모드 셋(IMS · WMS · POS · 고를 것이 둘 이상일 때만 · 판정 149 · 160)
     · IMS 화면 = 윗줄 펼침 메뉴 Purchasing ▾ · Sales ▾ · Inventory ▾ · Action Center · Settings ▾ (판정 153) · ☰ Menu 는 감춘다
       ✅ [2026-09-30 밤 lay-1c · 판정 169] Purchasing · Sales 의 **문서 화면**에서는 헤더 아래 탭 줄이 다시 선다(lay-1 전 모양) — 펼침 = 다른 갈래로 건너가는 길 · 탭 = 같은 갈래 안 옆 화면
     · WMS 화면 = 로고 + 모드만 더하고 나머지는 그대로(탭 줄 · ☰ Menu · 판정 160) · ☰ 의 내용은 WMS 화면만(IMS 로 가는 길은 모드 단추 하나)
     · POS 화면 = 로고 + 모드 + 이름 + Sign Out (판정 159) · ☰ 감춤 · 펼침 · 탭 없음
     · 110% 는 IMS · POS 만(판정 154 · 157) — 이 파일이 읽히는 즉시 <html data-ims-mode="ims|wms|pos"> 를 달고 ims-ui.css 가 zoom 을 건다
       ⚠️ 화면 파일이 <html data-ims-mode="…"> 를 미리 달아 두면 그대로 둔다(첫 그림부터 110% — 번쩍임이 없다 · 화면 차수에서)
     · 문(index.html) 도우미: imsAuth.firstScreen() · imsAuth.inRecovery (판정 163 · 비밀번호 복구 흐름을 깨지 않는다)
     · 모양은 전부 ims-ui.css 「헤더 — 로고 · 모드 · 윗줄 펼침」 구역 — 펼침 자리는 CSS(position:absolute) · 좌표 계산 없음(zoom 아래 어긋나지 않게)

   쓰는 법 (각 화면 스크립트 맨 위에서):
     imsAuth.start({ changePw:true }, (sb, me) => { ... });
     선택: { requireScreen:'purchasing' } — 그 화면 값이 null 인 사람은 들어오지 못한다(문장 후 signOut).
           ✅ [2026-09-30 실측] 열한 화면이 쓴다 — receiving · transfers · stock-moves · stock-adjustments · wms-* 일곱 (grep 11)
           { requireManager:true } — worker 는 들어오지 못한다(manager·supervisor·admin 통과). 2026-09-30 현재 어느 화면도 쓰지 않는다(grep 0).
   - 세션은 Supabase 가 브라우저에 유지한다 → 한 번 로그인하면 계속 유지.
   - 로그아웃: imsAuth.signOut()
   - "Change Password" 버튼은 {changePw:true} 를 준 화면에만 붙는다. ✅ [2026-09-30 실측] IMS 화면 22 가 준다(WMS 일곱만 안 준다) — index 하나가 아니다.
*/
(function(){
  const cfg = window.IMS_CONFIG || {};
  const IMS_AUTH_BUILD = "nav v33";     // [2026-12-04 nav v33 · 대화 Claude] photo-2b · 판정 photo-2 1 가 — Inventory 펼침 Families 뒤 · Combos 앞에 「Photo candidates」(photo-candidates.html · 열쇠 photo — 켜진 사람에게만 · admin 도 켜야 보인다 · photo:read 는 보기만 · 사진 앱 후보 승인) ← [2026-12-02 nav v32 · 대화 Claude] b2b-4s-2 · 판정 1822 — Sales 펼침 Customers 바로 뒤에 「Shopify Accounts」(shopify-accounts.html · 열쇠 sales · 탭 줄 아님 · 회사 동기화가 건너뛴 계정 · 손님 정리) ← [2026-12-01 nav v31 · 대화 Claude] Caleb 화면 시험(Web Orders wo split v1): 폰 폭용 「‹ Back to list」(#imsMBack)가 데스크톱에도 맨 단추로 보였다 — 숨김 규칙이 @media 안에만 있었다 → @media 밖에 #imsMBack{display:none} 한 줄 · 폰 폭 동작 무변 ← [2026-11-30 nav v30 · 대화 Claude] task-notice-1 · 판정 1736 ~ 1750 — WMS 「Tasks (n)」 숫자 = cal_task_my_count().total(열쇠 없음 · WMS 만인 직원도 · 1742 — 전에는 ims_action_counts 의 sales 문 때문에 늘 0) · 창 맨 위 「Notices to read」(cal_task_notices.unread · Got it → cal_task_read) · Task 표는 공지를 뺌 · 아래 「Recent notices」(received · 30 일) · 「Notices I posted」(posted · 읽음 n / m · 안 읽은 이름 · 1748) ← [2026-11-26 nav v29 · 대화 Claude] cp-1 · 판정 1693 — Settings 펼침에 「Price Lists」(price-lists.html · 열쇠 master · Discount Rules 뒤) ← [2026-11-26 nav v28 · 대화 Claude] 판정 1709 가(Caleb 「wms에만 접근이 되는 사람들에게 본인이 초대된 태스크가 보이게」) — WMS 화면 머리에만 「Tasks (n)」 단추(n = ims_action_counts.my_tasks · 오늘까지 열린 내 Task · 2 분 저장 · 0 이면 숫자 숨김) · 누르면 창: 내가 담당인 열린 Task(지난 62 일 ~ 앞 30 일 · cal_tasks 두 번 · manager-list My tasks 와 같은 거르기) · When · Task · Notes · Category · With · From · Mark done(cal_task_set_status) · IMS 화면은 무변(Action Centre 가 있다) · DB 무변 ← [2026-11-23 nav v27 · 대화 Claude] dayrec-a2 · 판정 1597 · 1598 — Sales 탭 줄 Credit Notes 뒤에 「Daily Reconciliation」(recon.html · 일일 대사 · 열쇠 recon — 켜진 사람에게만 · admin · supervisor 도 켜야 보인다 · DB dayrec-a1b) ← [2026-11-23 nav v26 · 대화 Claude] port-6 · 판정 1558 · 1559 — Settings 펼침에 「Customer Portal」(portal-accounts.html · 열쇠 master · Staff 뒤 · 탭 줄 아님) ← [2026-11-21 nav v25 · 대화 Claude] 판정 1496 A — Sales 탭 줄 Backorders 뒤에 「Emails」(so-emails.html · 문서 메일 목록 · 열쇠 sales) ← [nav v24]     // [2026-11-17 nav v24 · 대화 Claude] 판정 1304 · Caleb 폰 캡처(Settings 펼침 · 이름 펼침이 왼쪽 밖으로 잘림 · Action Centre 표 칸 · 단추가 안 보임): ① 펼침 자리 — 오른쪽 끝을 넘으면 오른쪽에 맞추고(nav v17) 그래도 왼쪽 끝을 넘으면 왼쪽에 맞춘다(.ims-drop-l) · 공통 css 의 「맨 끝 메뉴(Settings)는 오른쪽 맞춤」 이 폰에서 Settings 가 줄 맨 왼쪽으로 내려가면 왼쪽 밖으로 나갔다 · 이름 펼침(right:0)도 같은 맞춤(fitBox 하나) ② 폰 폭: 카드 안 모든 표(.kv · #wide 빼고)를 옆으로 밀기 — v18 의 `.card>table` 은 카드 바로 아래 표만 잡아 한 겹 안(#body · Action Centre 등)의 표가 잘렸다 ③ 판정 1304 A — 폰 폭에서 머리를 붙이지 않는다(position static · 메뉴가 서너 줄로 꺾여 화면 30 ~ 45 % 를 늘 가렸다) · Settings 화면 옆 목록(nav.tables · sticky top 70px)도 함께 static · 데스크톱 무변 ← [nav v23]     // [2026-11-16 nav v23 · 대화 Claude] 판정 1292-10 — 맨 위 줄 단독 링크 「Analytics」(analytics.html · 열쇠 analytics · Action Centre 다음) · 열쇠가 없는 직원에게는 안 보인다 ← [nav v22] [2026-11-16 nav v22 · 대화 Claude] 판정 1281 — 다크 · 라이트 모드를 모두에게(THEME_OPEN=true) · 기본은 라이트(THEME_DEFAULT) — 기기 설정은 「Auto」를 직접 고른 사람만 따른다 · 나중에 기본을 Auto 로 바꾸려면 THEME_DEFAULT 한 줄 ← [nav v21] [2026-11-16 nav v21 · 대화 Claude] 판정 1274 ~ 1277 — 다크 · 라이트 모드: 읽히는 즉시 <html data-theme="dark|light"> (ims-ui.css ui v2 의 다크 팔레트는 IMS · POS 만 · WMS 라이트 고정) · 이름 펼침 맨 위에 「Theme: Auto · Light · Dark」(브라우저가 기억 · Auto = 기기 설정 따름 · 다른 탭도 따라 바뀜) · 1 차는 admin 만(THEME_OPEN=false — 다른 직원은 늘 라이트 · 단추 없음) · 로그인 · 비밀번호 상자 · 이름 펼침 · 폰 폭 모양의 고정 색을 변수로(라이트 값 그대로) ←     // [2026-11-13 nav v20 · 대화 Claude] 폰 폭 상세 모양 — Caleb 「모바일에서 레이아웃이 엉클어지는 현상이 아직도 있어」(Products · Stock 캡처): ① v18 의 「카드 안 표는 옆으로 밀기」 가 이름표 표(.kv · 21 화면)까지 block 으로 만들어 값 칸이 잘렸다 → .kv 는 표 그대로 · 이름 칸 38 % 줄바꿈 ② 둘 · 셋 칸 격자(.cols · .sogrid · .pogrid · .cgrid · .invgrid · .dgrid · .socols · .mrow · .arr · .topgrid)는 한 칸 · 제품 머리 사진은 위로 폭 가득 ③ 재고 숫자 타일(.nums · 화면이 style 로 7 ~ 9 칸)은 한 줄 3 개 ④ 머리 단추 줄 줄바꿈 · 안내 글은 다음 줄 ⑤ 입력 창 격자(.fg 4 칸)는 2 칸 · 모두 imsMobileCss 의 @media 안 · 데스크톱 무변 · 화면 파일 무변 ←      // [2026-11-10 nav v19 · 대화 Claude] Integrations 에 Freightcom(freightcom.html · fcb v1 · 열쇠 null) ←     // [2026-11-09 nav v18b · 대화 Claude] 캐럿을 글자 그대로(▾ ▸) — v18a 는 CSS 코드값 \25BE 를 JS 문자열에 넣어 \25 가 8 진 escape 로 먹혀 「BE」 · 「B8」 이 보였다 ← [nav v18a] 폰에서 넓은 목록 건너뛰기 · 넓은 표 카드 줄(아래) ← [nav v18] 판정 1138 — 폰 폭(max-width:760px · IMS 화면만): 목록 + 상세 화면(.wrap · .list · #detail · 13 화면)은 처음엔 목록만 · 줄을 누르면 상세만 화면 가득 + 「‹ Back to list」 · 상세 첫 카드는 펼침 · 나머지 카드는 제목(h3)에 ▸ 캐럿으로 접힘 · 카드 안 넓은 표는 옆으로 밀기 · 넓은 목록 ↔ 상세 화면(9)도 접힘 · 표 밀기 · 모양은 <style id="imsMobileCss"> 한 곳 · 데스크톱 무변 · Caleb 「모바일에서는 전체목록을 볼 필요는 없을것 같아 … 어느 메뉴든」 ⇒ 간단 목록이 있는 화면(#wide + #wrapBox + loadList · 12)은 폰에서 넓은 목록을 건너뛴다(showWide 를 감싸 간단 목록으로) · 넓은 목록뿐인 화면(#wide 표 · 9)은 표를 카드 줄로(머리 줄 감춤 · 첫 칸 굵게 · 칸 감추지 않음) · #backWide 감춤 ← [2026-11-09 nav v17 · 대화 Claude] 판정 1137 — 이름 펼침(IMS 화면 · changePw 를 준 화면): 「이름 · 역할 ▾」 을 누르면 Change Password · Sign Out · 빌드 표시 둘(화면 판 #buildTag · 공통 js 판) — 원래 요소를 옮긴다(화면이 건 onclick 그대로) · Manual 은 줄에 남는다 · 좁은 폭: 윗줄 펼침이 머리 오른쪽 끝을 넘으면 오른쪽에 맞춰 연다 · 탭 줄은 줄바꿈(폰에서 뒤 탭이 잘리던 것) · 모양은 이 파일이 넣는 <style id="imsHdrFitCss"> 한 곳(ims-ui.css 무변) ← [2026-11-09 nav v16 · 대화 Claude] 판정 1136 — 맨 위 메뉴에 Integrations(Action Centre 뒤 · Settings 앞): QuickBooks(Sales 에서 옮김) · Shopify Stores(Settings 에서 옮김) · 둘 다 탭 줄 · 열쇠 · 보기 그대로(qbo · shopify) · Web Orders 는 Sales 그대로 ← [2026-11-06 nav v15 · 대화 Claude] ac-count-1: Action Centre 메뉴에 할 일 숫자 배지(ims_action_counts · All branches 합 total · sessionStorage 2 분 · 0 이면 숨김 · 함수가 없으면 숨김 · window.imsActionBadgeSet 로 Action Centre 화면이 같은 숫자를 넣는다) ←     // [2026-11-02 nav v14 · Claude Code] qbo-sync-2d1 · 판정 971: Sales 묶음에 QuickBooks(qbo-send.html · 열쇠 qbo · 보기 qbo:read) ←     // [2026-10-25 nav v13 · 대화 Claude] 판정 210 그대로(manual-3a 이견 2) — Product Sheet 가 섰으니 Supplier Products 를 Inventory 메뉴에서 뺐다(줄은 주석으로 남김 · 화면 파일은 그대로 · 주소로는 열린다 · 다른 화면의 링크 0) ←     // [2026-10-25 nav v12 · 대화 Claude] 판정 731 — WMS ☰ Menu 맨 끝에 「Manual」(줄 하나 띄우고 · 새 탭 help.html#ch-04-wms — 4 장 WMS 파일 이름 04-wms.md 를 가리킨다 · 장이 서기 전에는 매뉴얼 첫머리) · WMS 머리는 그대로 ←     // [2026-10-25 nav v11 · 대화 Claude] 판정 725 — Change Password 앞에 「Manual」 단추(help.html 을 새 탭으로 · 고른 언어는 help.html 이 기억) · changePw 를 주는 IMS 화면에만 · help.html 자신에는 안 붙는다 ←     // [2026-10-23 nav v10 · 대화 Claude] Inventory 펼침에 B-grade Stock(stock-bgrade.html · 열쇠 stock_adjust · Stock Adjustments 뒤 · bgr-1a ~ 1c · 판정 629 ~ 648) ←     // [2026-10-22 nav v9 · 대화 Claude] Purchasing 펼침에 Reorder Planner(purchasing.html · pur-2) — Suppliers 뒤 ←     // [2026-10-20 nav v8 · 대화 Claude] WMS 탭에 Stock Lookup(wms-stock.html · 열쇠 없음 · Bin Moves 다음 · WMS 첫 화면 순서는 그대로) ← [2026-10-10 nav v7 · 대화 Claude] Sales 에 Web Orders(shopify-orders.html · 열쇠 sales · 탭 · ord-1c · 판정 363 ~ 372 · 430 ~ 435) ← [2026-10-09 nav v6 · 대화 Claude] Settings 에 Shopify Stores(shopify-stores.html · 화면 값 shopify — asung-wms shop-1a 의 새 권한 키) ← nav v5: 헤더 빌드 표시 뒤에 붙는다(#buildTag 뒤 · 공통 js 의 판) — 이 파일을 고치면 올린다
  let sb=null, me=null, access=null, onReady=null, opts={};

  /* ⚠️ 비밀번호 복구 — 재설정 메일의 주소는 location.origin+location.pathname(doForgot) 이라 index 로 돌아온다.
     문이 곧바로 다른 화면으로 보내면 PASSWORD_RECOVERY 대화상자가 사라진다 ⇒ 주소의 type=recovery 를 **동기로 먼저** 읽어 둔다
     (supabase-js 가 해시를 처리해 지우기 전 · 이벤트는 비동기라 문의 콜백보다 늦을 수 있다). 문은 imsAuth.inRecovery 로 묻는다. */
  let recovery = /(^|[#&?])type=recovery(&|$)/.test(location.hash) || /(^|[&?])type=recovery(&|$)/.test(location.search);

  /* ---- 화면 표 — 메뉴 · 모드 · 탭이 **이 배열 하나**에서 나온다 (2026-09-17 · 2026-09-30 lay-1 재배치) ----
     [이름, 주소, 화면 값(perms 어휘 · null 이면 로그인만으로 보인다), 모드('ims'|'wms'|'pos'), 탭에 서나(true 면 그 갈래의 탭 줄에 · 판정 169: IMS 는 Purchasing · Sales 의 문서 화면 열 줄 · WMS 는 일곱 전부 · 마스터 · Inventory · Action Center · Settings 는 false = 펼침에만), 갈래]
     ⭐ 화면 값은 ims_perm_catalog() 의 어휘 — purchasing · master · receiving · staff · sales · stock_adjust · transfer · stock_move · picking · packing · fulfillment · wms_receiving · wms_manage · shopify(nav v6).
        노출 = access.screens[값] 이 null 이 아니면('read' 도 보인다). ⚠️ 이 차수(lay-1)는 열쇠 칸을 하나도 바꾸지 않았다.
     ⭐ 갈래(여섯째) — IMS 윗줄 펼침의 자리: 'purchasing' · 'sales' · 'inventory' · 'action' · 'settings' (판정 150 · 151 · 152 · 164 · 165 · 166) · null = 펼침에 안 선다(Dashboard) · WMS 는 'warehouse' 하나.
        갈래는 그 사람에게 보이는 화면이 하나라도 있을 때만 선다 · 줄 순서 = 펼침 안 순서.
     ⭐ 모드 — 'pos' 는 DB 모드가 아니다(ims_perm_catalog modes = wms · ims 둘뿐 · 20260928201753). POS 모드는 **화면 쪽에서만**: access.modes 에 'ims' 가 있고 pos.html 이 보이면(sales 열쇠) 선다 — 아래 canEnter · ⬜ 판정 거리(lay-1 보고 ①).
     ⚠️ 빈 링크를 메뉴에 두지 않는다(판정 162) — 아직 없는 화면은 **주석 줄로 순서 자리만**. ⚠️ dashboard.html · system-check.html 은 lay-2 가 짓는다(같이 push).
     ⚠️ [2026-09-30] 이름은 보이는 글자만(파일 · 열쇠 무변): Manager List → 「Action Center」(판정 165) · Purchase Invoices → 「Purchase Invoices & Credits」(invoices.html · 판정 170 · 화면 <title> 과 같다 · 이 화면이 크레딧도 다룬다 · & 는 네 출력 경로 전부 esc() 를 지난다) · Supplier Payments(payments.html) · Purchase Receipts(receiving.html · 판정 40).
     ⚠️ Supplier Products 는 상품 화면이 설 때까지 Inventory 의 Products 바로 뒤(판정 151 임시) — 그 뒤 메뉴에서 빠진다.
     ⚠️ [2026-10-01 thumb-1] Product Sheet(product-sheet.html) 를 Products 뒤에 더했다(판정 200) · Supplier Products 빼기는 Sheet 가 선 뒤 · Families 는 메뉴에 남는다(판정 210 · 203 고침) · 상품 만들기 · 사진 ⬜ 자리는 Products 가 맡아 지웠다
     ✅ Home(index.html) 줄은 없앴다 — index 는 문이다(판정 163). */
  const items=[
    // IMS 첫 화면 — 펼침에 안 선다(갈래 null) · 로고 · IMS 모드 단추 · firstScreen() 이 여기로 보낸다 (판정 158 · 163 · lay-2)
    ["Dashboard","dashboard.html",null,"ims",false,null],
    // Purchasing (판정 150 · 탭 다섯 = 문서 화면 · 판정 169)
    ["Purchase Orders","po.html","purchasing","ims",true,"purchasing"],
    ["Purchase Invoices & Credits","invoices.html","purchasing","ims",true,"purchasing"],
    ["Charges","charges.html","purchasing","ims",true,"purchasing"],
    ["Supplier Payments","payments.html","purchasing","ims",true,"purchasing"],
    ["Purchase Receipts","receiving.html","receiving","ims",true,"purchasing"],
    ["Suppliers","suppliers.html","master","ims",false,"purchasing"],
    ["Reorder Planner","purchasing.html","purchasing","ims",false,"purchasing"],   // nav v9(2026-10-22 · pur-2 · 판정 604 ~ 608 · 616) — 옮긴 발주앱(tools/purchasing.html 을 통째로) · 보기 purchasing 읽기 · 설정 · 발주 초안 purchasing 쓰기(창구가 가른다)
    // Sales (판정 150 · 탭 다섯 = 문서 화면 · 판정 169 · POS 는 모드로 갈라 여기 없다 · 판정 159)
    ["Sales Orders","so.html","sales","ims",true,"sales"],
    ["Web Orders","shopify-orders.html","sales","ims",true,"sales"],   // nav v7(2026-10-10 · ord-1c) — 받은 웹 오더(Shopify) · 보기 sales 읽기 · 손님 · 줄 고르기 sales 쓰기(창구) · 지금 처리 = shopify
    ["Sales Invoices","so-invoices.html","sales","ims",true,"sales"],
    ["Customer Payments","so-payments.html","sales","ims",true,"sales"],
    ["Credit Notes","so-credits.html","sales","ims",true,"sales"],
    ["Daily Reconciliation","recon.html","recon","ims",true,"sales"],   // nav v27(2026-11-23 · dayrec-a2 · 판정 1597 · 1598) — 일일 대사(매출 표 · 뒤에 입금 · 경고 · TD) · 열쇠 recon — 켜진 사람에게만(admin · supervisor 도 · dayrec-a1b)
    ["Backorders","so-backorders.html","sales","ims",true,"sales"],
    ["Emails","so-emails.html","sales","ims",true,"sales"],   // nav v25(2026-11-21 · 판정 1496 · mail-att-a3) — 보낸 문서 메일(인보이스 · PROFORMA · SO · 크레딧 노트) 목록 · 상세 · 첨부 내려받기 · 보기 sales 읽기 · 다시 보내기 · 취소 · 보낸 것으로 닫기는 창구의 can_*
    ["Customers","customers.html","sales","ims",false,"sales"],   // cs-5 ①(2026-10-05 · 판정 236 ~ 241) — 판정 150 · 162 의 자리 · 보기는 sales 읽기 · 쓰기는 창구가 가른다
    ["Shopify Accounts","shopify-accounts.html","sales","ims",false,"sales"],   // nav v32(2026-12-02 · b2b-4s-2 · 판정 1822) — 회사 동기화(B2B)가 건너뛴 계정 · 손님 줄을 정리(잇기 · 새 손님 허용 · 두기 · 끊기) · 창구 문 = sales(보기) · 쓰기는 창구가 가른다
    // Inventory (판정 150 · 151)
    ["Stock Availability","stock.html",null,"ims",false,"inventory"],   // stk-3(2026-10-06 · 판정 257 · 258) — 브랜치별 가용 · bin · 움직임 · 열쇠 없음 = 로그인한 직원 누구나(창구 문 = 활성 직원)
    ["Products","products.html","master","ims",false,"inventory"],
    ["Product Sheet","product-sheet.html","master","ims",false,"inventory"],
    // ["Supplier Products","supplier-products.html","master","ims",false,"inventory"],   // nav v13 — 판정 210: Product Sheet 가 서서 메뉴에서 뺐다(화면은 주소로 열린다)
    ["Families","families.html","master","ims",false,"inventory"],
    ["Photo candidates","photo-candidates.html","photo","ims",false,"inventory"],   // nav v33(2026-12-04 · photo-2b) — 사진 앱이 올린 후보 승인 · 열쇠 photo(보기 photo:read · admin 도 켜야 · 창구 photo_gate)
    ["Combos","combos.html","master","ims",false,"inventory"],   // combo-2(2026-10-27 · 판정 810 · 824) — 콤보 찾기 · New combo · 구성품 고치기 · Release · 열쇠 master(Products · Families 와 같다)
    ["Stock Adjustments","stock-adjustments.html","stock_adjust","ims",false,"inventory"],
    ["B-grade Stock","stock-bgrade.html","stock_adjust","ims",false,"inventory"],   // nav v10(2026-10-23 · bgr v1) — B급 칸 재고 · Move to B-grade · Move back · 값 · 보기는 stock_adjust 화면 열쇠 · 옮기기 · 값은 창구 문 ims_can_adjust(판정 638)
    ["Transfers","transfers.html","transfer","ims",false,"inventory"],
    ["Bin Moves (office)","stock-moves.html","stock_move","ims",false,"inventory"],
    // Action Center — 펼침 없이 링크 하나 (판정 152 · 165 · 파일 manager-list.html · 열쇠 sales 그대로)
    ["Action Centre","manager-list.html","sales","ims",false,"action"],
    // Analytics — 펼침 없이 링크 하나(nav v23 · 판정 1282 · 1287 · 1292-10) · 열쇠 analytics(admin 도 켜야 열림 · 판정 1292-2) · 탭은 화면 안(판정 1290)
    ["Analytics","analytics.html","analytics","ims",false,"analytics"],
    // ── Integrations(nav v16 · 판정 1136 · Caleb 2026-11-09 「인테그레이션을 따로 뽑으면 어떨까」) — 연동을 관리 · 보내는 화면만 · Web Orders 는 오더 받는 일이라 Sales 에 둔다 · Freightcom 은 자기 화면이 생기면
    ["QuickBooks","qbo-send.html","qbo","ims",true,"integrations"],   // nav v16(2026-11-09 · 판정 1136 · Sales → Integrations) ← nav v14(2026-11-02 · qbo-sync-2d1 · 판정 971) — 북키퍼가 골라 보내는 QuickBooks 보내기 · 열쇠 qbo(보기 qbo:read) · 탭 줄에도(Sales 문서 화면 · 판정 169)
    ["Shopify Stores","shopify-stores.html","shopify","ims",true,"integrations"],   // nav v16(2026-11-09 · 판정 1136 · Settings → Integrations · 탭 줄에도) ← nav v6(2026-10-09 · shop-1a 584aaf0 · shop-1b 9d67484) — 보기 · Check connection = shopify(manager 이상 · 쓰기) · 스토어 · 짝 고치기 = admin(창구)   // dr v1(2026-10-06 · dsc-4 · 판정 285 · 330 ~ 344) — 보기 · 고치기 master · 쿠폰 발행 · 무효
    ["Freightcom","freightcom.html",null,"ims",true,"integrations"],   // nav v19(2026-11-10 · fc-track-4 · 판정 1167 · 1168 · fcb v1) — 쉽먼트 보드 · 열쇠 null(로그인한 직원 누구나 메뉴에 보임) · 문은 DB 창구 fc_board 가 건다(상태 = sales 보기 ∨ fulfillment 보기 ∨ freight_booking 쓰기 ∨ 돈 문 · 돈 = freight_booking ∨ purchasing 쓰기 · 창고 경계) · 권한 없는 직원은 화면에서 거부 글을 본다
    // Settings (판정 150 · 151 · 166)
    ["Settings","settings.html","master","ims",false,"settings"],
    ["Surcharge Groups","surcharge-groups.html","master","ims",false,"settings"],   // surcharge-4b(판정 231) — 보기는 master · 고치기는 admin(창구)
    ["Staff","staff.html","staff","ims",false,"settings"],
    ["Customer Portal","portal-accounts.html","master","ims",false,"settings"],   // nav v26(2026-11-23 · port-6 · 판정 1558 · 1559) — 포털 계정 · 손님으로 보기 · 문은 DB portal_staff_gate(Settings 쓰기)
    ["Discount Rules","discount-rules.html","master","ims",false,"settings"],
    ["Price Lists","price-lists.html","master","ims",false,"settings"],   // nav v29(2026-11-26 · cp-1 · 판정 1693) — 손님 합의 가격표 · 읽기는 sales 보기도 되지만 메뉴는 master(가격 관리)
    ["System Check","system-check.html",null,"ims",false,"settings"],
    // POS 모드 — pos.html 하나 · 펼침 · ☰ 없음 (판정 159)
    ["POS","pos.html","sales","pos",false,null],
    // WMS 모드 — 탭 줄 · ☰ Menu 유지 (판정 160) · ⭐ Split & Waves 맨 앞(판정 173) — 탭 · ☰ · WMS 모드 단추 · 로고 · firstScreen() 이 이 순서를 따른다:
    //   wms_manage 가 있는 사람(매니저 이상)의 WMS 첫 화면 = Split & Waves · 없는 창고 직원 = Picking
    ["Split & Waves","wms-manager.html","wms_manage","wms",true,"warehouse"],
    ["Picking","wms-picker.html","picking","wms",true,"warehouse"],
    ["Packing","wms-packer.html","packing","wms",true,"warehouse"],
    ["Fulfillment","wms-fulfillment.html","fulfillment","wms",true,"warehouse"],
    ["Receiving","wms-receiver.html","wms_receiving","wms",true,"warehouse"],
    ["Bin Moves","wms-mover.html","stock_move","wms",true,"warehouse"],
    ["Stock Lookup","wms-stock.html",null,"wms",true,"warehouse"],   // nav v8(2026-10-20 · ws v1 · stk-av-1 3ed5753) — 스캔 · 입력으로 두 브랜치 재고 · bin · 예약(손님 이름 없음) · 열쇠 없음 = WMS 에 들어올 수 있는 직원 누구나(창구 문 = 활성 직원 · 판정 268 · 569)
    ["WMS Admin","wms-admin.html","wms_manage","wms",true,"warehouse"],
  ];
  const modeDefs=[["ims","IMS"],["wms","WMS"],["pos","POS"]];     // 순서 = 모드 단추 순서 = firstScreen() 의 우선순위 (판정 163)
  const groupDefs=[                                                  // [갈래, 보이는 이름, 펼침 없이 링크 하나인가]
    ["purchasing","Purchasing",false],
    ["sales","Sales",false],
    ["inventory","Inventory",false],
    ["action","Action Centre",true],
    ["analytics","Analytics",true],   // nav v23
    ["integrations","Integrations",false],   // nav v16 · 판정 1136
    ["settings","Settings",false],
  ];

  // 현재 화면 = 경로의 마지막 조각(소문자) · 「/」로 끝나면 index.html · 쿼리(?id=)·해시는 pathname 에 없다
  const here=(location.pathname.split("/").pop()||"index.html").toLowerCase();
  const hereItem=items.find(it=>it[1].toLowerCase()===here)||null;
  // 파일 이름으로 모드를 정한다 — 표에 있으면 그 줄 · 없으면 wms-*.html 은 wms · 나머지(index · dashboard · 모르는 것)는 ims
  function modeOfFile(f){ const it=items.find(x=>x[1].toLowerCase()===f); if(it&&it[3]) return it[3]; return /^wms-/.test(f)?"wms":"ims"; }
  const hereMode=modeOfFile(here);
  // ⭐ 110% — 로그인을 기다리지 않고 **읽히는 즉시**(동기) 단다 · ims-ui.css: html[data-ims-mode="ims"],html[data-ims-mode="pos"]{zoom:1.1}
  //    화면 파일이 미리 달아 둔 값은 그대로 둔다(첫 그림부터 맞는 크기 · 번쩍임 0 — 화면 차수가 <html data-ims-mode="…"> 를 넣을 수 있게).
  if(!document.documentElement.getAttribute("data-ims-mode")) document.documentElement.setAttribute("data-ims-mode", hereMode);

  /* ⭐ nav v21 · 판정 1274 ~ 1277 — 다크 · 라이트 모드
     · 값 셋(localStorage "ims_theme"): auto(기기 설정 따름) · light · dark — 브라우저마다 기억(같은 PC 의 IMS · POS 가 함께 · 다른 탭도 storage 이벤트로 따라온다)
     · 읽히는 즉시(로그인 전) <html data-theme> 를 단다 — 다크로 고른 브라우저가 흰 화면으로 한 번 번쩍이지 않게
     · [nav v22 · 판정 1281] 지금은 THEME_OPEN=true · THEME_DEFAULT="light" — 아래 두 줄은 1 차 때의 설명
     · ⭐ THEME_OPEN=false = 1 차(판정 1276): 값이 없으면 light(기기 설정을 따르지 않는다) · 로그인 뒤 admin 이 아니면 늘 light · 단추는 admin 의 이름 펼침에만
       ⇒ 화면들을 다 고친 뒤 true 한 줄이면 모두에게(값이 없으면 auto · 단추 모두에게 · 판정 1275)
     · 색은 ims-ui.css(ui v2) 한 곳 — data-ims-mode 가 ims · pos 일 때만 다크 팔레트가 걸린다(WMS 는 data-theme 이 달려도 라이트) */
  const THEME_KEY="ims_theme", THEME_OPEN=true, THEME_DEFAULT="light";   // nav v22 · 판정 1281 — 모두에게 · 값이 없으면 light(Auto 는 고른 사람만)
  let themeAllowed=null;      // null = 로그인 전(아직 모름) · true/false = 로그인 뒤
  const themeMq=(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)"))||null;
  function themeRead(){ try{ const v=localStorage.getItem(THEME_KEY); return (v==="auto"||v==="light"||v==="dark")?v:null; }catch(e){ return null; } }
  function themeApply(){
    let pref=themeRead()||THEME_DEFAULT;
    if(themeAllowed===false) pref="light";
    const dark=pref==="dark"||(pref==="auto"&&!!(themeMq&&themeMq.matches));
    const root=document.documentElement;
    root.setAttribute("data-theme", dark?"dark":"light");
    root.setAttribute("data-theme-pref", pref);
    themePaint();
  }
  function themeSet(v){ try{ localStorage.setItem(THEME_KEY,v); }catch(e){} themeApply(); }
  function themePaint(){
    const p=document.documentElement.getAttribute("data-theme-pref");
    document.querySelectorAll("#imsTheme button[data-theme-set]").forEach(b=>{ const on=b.getAttribute("data-theme-set")===p; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on?"true":"false"); });
  }
  if(themeMq){ try{ themeMq.addEventListener("change", themeApply); }catch(e){ try{ themeMq.addListener(themeApply); }catch(_){} } }
  window.addEventListener("storage",(e)=>{ if(e.key===THEME_KEY) themeApply(); });
  themeApply();

  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

  function injectStyles(){
    if(document.getElementById("imsAuthStyle")) return;
    const s=document.createElement("style"); s.id="imsAuthStyle";
    s.textContent=`
      #imsLogin{position:fixed;inset:0;z-index:9999;background:var(--bg,#f7f8fa);display:flex;align-items:center;justify-content:center;font-family:"Inter",system-ui,-apple-system,"Malgun Gothic","Apple SD Gothic Neo",sans-serif}
      #imsLogin .wcard{width:360px;max-width:92vw;background:var(--ims-surface,#fff);border:1px solid var(--line,#e5e9ef);border-radius:16px;box-shadow:0 4px 24px rgba(16,22,30,.08);padding:30px 28px}
      #imsLogin h2{margin:0 0 4px;font-size:19px;color:var(--ink,#12161c)}
      #imsLogin .sub{margin:0 0 20px;color:var(--muted,#6b7686);font-size:13px}
      #imsLogin label{display:block;font-size:11px;font-family:ui-monospace,Menlo,monospace;color:var(--muted,#6b7686);text-transform:uppercase;letter-spacing:.04em;margin:12px 0 5px}
      #imsLogin input{width:100%;border:1px solid var(--line,#e5e9ef);border-radius:9px;padding:11px 12px;font-size:14px;font-family:inherit}
      #imsLogin input:focus{outline:none;border-color:var(--accent,#2f6df6);box-shadow:0 0 0 3px var(--ims-focus,rgba(47,109,246,.12))}
      #imsLogin button.main{width:100%;margin-top:18px;border:0;background:var(--ink,#12161c);color:var(--ims-on-ink,#fff);border-radius:9px;padding:12px;font:inherit;font-size:14px;font-weight:700;cursor:pointer}
      #imsLogin button.main:disabled{opacity:.6;cursor:default}
      #imsLogin .err{margin-top:12px;color:var(--ims-err,#dc2626);font-size:12.5px;min-height:16px;font-weight:600}
      #imsLogin .ok{margin-top:6px;color:var(--ims-on,#16a34a);font-size:12.5px;min-height:16px;font-weight:600}
      #imsLogin .brand{font-family:ui-monospace,Menlo,monospace;font-weight:800;font-size:13px;color:var(--ink,#12161c);margin-bottom:18px;text-align:center}
      #imsLogin .brand img{height:36px;width:auto;display:inline-block;filter:var(--ims-logo-filter,none)}
      #imsLogin .linkrow{margin-top:14px;text-align:center}
      #imsLogin .link{background:none;border:0;color:var(--accent,#2f6df6);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:4px;width:auto;margin:0}
      #imsPwModal{position:fixed;inset:0;z-index:10000;background:var(--ims-overlay,rgba(16,22,30,.45));display:none;align-items:center;justify-content:center;font-family:"Inter",system-ui,-apple-system,"Malgun Gothic","Apple SD Gothic Neo",sans-serif}
      #imsPwModal.show{display:flex}
      #imsPwModal .wcard{width:340px;max-width:92vw;background:var(--ims-surface,#fff);border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.3);padding:26px 24px}
      #imsPwModal h3{margin:0 0 4px;font-size:17px;color:var(--ink,#12161c)}
      #imsPwModal p{margin:0 0 16px;color:var(--muted,#6b7686);font-size:12.5px}
      #imsPwModal label{display:block;font-size:11px;font-family:ui-monospace,Menlo,monospace;color:var(--muted,#6b7686);text-transform:uppercase;margin:10px 0 5px}
      #imsPwModal input{width:100%;border:1px solid var(--line,#e5e9ef);border-radius:9px;padding:11px 12px;font-size:14px;font-family:inherit}
      #imsPwModal input:focus{outline:none;border-color:var(--accent,#2f6df6);box-shadow:0 0 0 3px var(--ims-focus,rgba(47,109,246,.12))}
      #imsPwModal .row{display:flex;gap:8px;margin-top:18px}
      #imsPwModal .row button{flex:1;border:0;border-radius:9px;padding:11px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}
      #imsPwModal .cancel{background:var(--ims-hover,#eef1f6);color:var(--ink,#12161c)}
      #imsPwModal .save{background:var(--ink,#12161c);color:var(--ims-on-ink,#fff)}
      #imsPwModal .msg{margin-top:12px;font-size:12.5px;font-weight:600;min-height:16px}
      #imsPwModal .msg.err{color:var(--ims-err,#dc2626)} #imsPwModal .msg.ok{color:var(--ims-on,#16a34a)}
    `;
    document.head.appendChild(s);
  }

  /* login screen */
  function showLogin(prefillMsg){
    injectStyles();
    let el=document.getElementById("imsLogin");
    if(!el){
      el=document.createElement("div"); el.id="imsLogin";
      el.innerHTML=`<div class="wcard">
        <div class="brand"><img src="asung-logo-dark.png" alt="ASUNG"></div>   <!-- ✅ [2026-09-30 lay-1] 로고 파일을 이 레포로 옮겼다(asung-wms 에서 바이트 복사 · 판정 149) -->
        <h2>Sign In</h2>
        <p class="sub">Sign in with your company email and password.</p>
        <label>Email</label>
        <input id="imsEmail" type="email" autocomplete="username" placeholder="you@asung.ca">
        <label>Password</label>
        <input id="imsPw" type="password" autocomplete="current-password" placeholder="XXXXXXXX">
        <button class="main" id="imsLoginBtn">Sign In</button>
        <div class="err" id="imsErr"></div>
        <div class="ok" id="imsOk"></div>
        <div class="linkrow"><button class="link" id="imsForgot">Forgot your password?</button></div>
      </div>`;
      document.body.appendChild(el);
      document.getElementById("imsLoginBtn").onclick=doLogin;
      document.getElementById("imsForgot").onclick=doForgot;
      document.getElementById("imsPw").addEventListener("keydown",e=>{if(e.key==="Enter")doLogin();});
      document.getElementById("imsEmail").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("imsPw").focus();});
    }
    el.style.display="flex";
    if(prefillMsg) document.getElementById("imsErr").textContent=prefillMsg;
    setTimeout(()=>{const f=document.getElementById("imsEmail"); if(f)f.focus();},50);
  }
  function hideLogin(){ const el=document.getElementById("imsLogin"); if(el)el.style.display="none"; }
  function loginErr(m){ const e=document.getElementById("imsErr"),o=document.getElementById("imsOk"); if(o)o.textContent=""; if(e)e.textContent=m||""; }
  function loginOk(m){ const e=document.getElementById("imsErr"),o=document.getElementById("imsOk"); if(e)e.textContent=""; if(o)o.textContent=m||""; }

  async function doLogin(){
    loginErr("");
    const email=document.getElementById("imsEmail").value.trim();
    const pw=document.getElementById("imsPw").value;
    if(!email||!pw){ loginErr("Enter your email and password."); return; }
    const btn=document.getElementById("imsLoginBtn"); btn.disabled=true; btn.textContent="Signing in…";
    try{
      const {error}=await sb.auth.signInWithPassword({email,password:pw});
      if(error){ loginErr("Sign-in failed: check your email or password."); btn.disabled=false; btn.textContent="Sign In"; return; }
      const ok=await resolveIdentity();
      if(!ok){ btn.disabled=false; btn.textContent="Sign In"; return; }
      hideLogin(); btn.disabled=false; btn.textContent="Sign In";
      attachAccountControls();
      onReady(sb, me);
    }catch(e){ loginErr("Error: "+(e.message||e)); btn.disabled=false; btn.textContent="Sign In"; }
  }

  /* forgot password (email link) */
  async function doForgot(){
    const email=document.getElementById("imsEmail").value.trim();
    if(!email){ loginErr("Enter your email first, then click this."); return; }
    loginErr("");
    try{
      const redirectTo=location.origin+location.pathname;
      const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo});
      if(error){ loginErr("Send failed: "+error.message); return; }
      loginOk("A reset link has been sent to your email. Please check your inbox.");
    }catch(e){ loginErr("Error: "+(e.message||e)); }
  }

  /* change-password modal */
  function ensurePwModal(){
    injectStyles();
    let m=document.getElementById("imsPwModal");
    if(m) return m;
    m=document.createElement("div"); m.id="imsPwModal";
    m.innerHTML=`<div class="wcard">
      <h3>Change Password</h3>
      <p>Enter a new password (at least 6 characters).</p>
      <label>New password</label>
      <input id="imsNewPw" type="password" autocomplete="new-password" placeholder="XXXXXXXX">
      <label>Confirm new password</label>
      <input id="imsNewPw2" type="password" autocomplete="new-password" placeholder="XXXXXXXX">
      <div class="row"><button class="cancel" id="imsPwCancel">Cancel</button><button class="save" id="imsPwSave">Change</button></div>
      <div class="msg" id="imsPwMsg"></div>
    </div>`;
    document.body.appendChild(m);
    document.getElementById("imsPwCancel").onclick=()=>{ m.classList.remove("show"); };
    document.getElementById("imsPwSave").onclick=savePw;
    document.getElementById("imsNewPw2").addEventListener("keydown",e=>{if(e.key==="Enter")savePw();});
    return m;
  }
  function showChangePw(){ const m=ensurePwModal(); document.getElementById("imsNewPw").value=""; document.getElementById("imsNewPw2").value=""; document.getElementById("imsPwMsg").textContent=""; m.classList.add("show"); setTimeout(()=>document.getElementById("imsNewPw").focus(),50); }
  async function savePw(){
    const msg=document.getElementById("imsPwMsg"); msg.className="msg";
    const p1=document.getElementById("imsNewPw").value, p2=document.getElementById("imsNewPw2").value;
    if(p1.length<6){ msg.className="msg err"; msg.textContent="Must be at least 6 characters."; return; }
    if(p1!==p2){ msg.className="msg err"; msg.textContent="Passwords do not match."; return; }
    const btn=document.getElementById("imsPwSave"); btn.disabled=true; btn.textContent="Changing…";
    try{
      const {error}=await sb.auth.updateUser({password:p1});
      if(error){ msg.className="msg err"; msg.textContent="Change failed: "+error.message; btn.disabled=false; btn.textContent="Change"; return; }
      msg.className="msg ok"; msg.textContent="Password changed successfully.";
      recovery=false;     // 복구가 끝났다 — 문이 이제 보내도 된다(아래 이벤트로 알린다)
      setTimeout(()=>{ const mm=document.getElementById("imsPwModal"); if(mm)mm.classList.remove("show"); btn.disabled=false; btn.textContent="Change";
        try{ document.dispatchEvent(new CustomEvent("ims:password-changed")); }catch(e){} },1200);
    }catch(e){ msg.className="msg err"; msg.textContent="Error: "+(e.message||e); btn.disabled=false; btn.textContent="Change"; }
  }

  /* after login: insert "Change Password" next to #logoutBtn — ONLY when the page
     opts in with {changePw:true}. ✅ [2026-09-30] IMS 화면 22 가 준다 · WMS 일곱은 안 준다(창고 화면은 깨끗하게). */
  function attachAccountControls(){
    themeAllowed = THEME_OPEN || !!(me && me.role==="admin");   // nav v21 · 판정 1276
    themeApply();
    if(!opts.changePw) return;
    const lo=document.getElementById("logoutBtn");
    if(!lo || document.getElementById("imsPwBtn")) return;
    const b=document.createElement("button");
    b.id="imsPwBtn"; b.type="button"; b.textContent="Change Password"; b.title="Change password";
    b.className=lo.className;
    if(lo.getAttribute("style")) b.setAttribute("style", lo.getAttribute("style"));
    b.onclick=showChangePw;
    lo.parentNode.insertBefore(b, lo);
    /* nav v11 · 판정 725 — 매뉴얼(help.html) · 새 탭이라 하던 일을 잃지 않는다 · help.html 자신에는 안 붙인다 */
    if(!/(^|\/)help\.html$/.test(location.pathname) && !document.getElementById("imsHelpBtn")){
      const h=document.createElement("button");
      h.id="imsHelpBtn"; h.type="button"; h.textContent="Manual"; h.title="Open the IMS manual in a new tab";
      h.className=lo.className;
      if(lo.getAttribute("style")) h.setAttribute("style", lo.getAttribute("style"));
      h.onclick=()=>window.open("help.html","_blank","noopener");
      lo.parentNode.insertBefore(h, b);
    }
    try{ buildAcctMenu(); }catch(e){ console.warn("account menu failed", e); }   // nav v17 · 판정 1137
  }

  /* nav v17 · 판정 1137 — 이름 펼침. IMS 화면에서만(WMS · POS 머리는 그대로).
     #who 를 단추 안으로 · #imsPwBtn · #logoutBtn · #buildTag · .ims-authtag 를 펼침 안으로 **옮긴다**(새로 만들지 않는다 — 화면 · ims-ui.js imsHeader 가 건 onclick · textContent 가 그대로 산다).
     setupHeader 가 나중에 돌면 .ims-authtag 를 이 펼침에 넣는다(아래 setupHeader 한 줄). */
  /* nav v24 — 펼침 자리 맞춤(메뉴 펼침 · 이름 펼침 같이) · 같은 좌표계(머리 · 펼침 둘 다 getBoundingClientRect — zoom 아래에서도 맞다)
     ① 오른쪽 끝을 넘으면 오른쪽 맞춤(rCls · 메뉴만 — 이름 펼침은 원래 오른쪽 맞춤) ② 그래도(또는 원래) 왼쪽 끝을 넘으면 왼쪽 맞춤(ims-drop-l) · 폭이 머리보다 넓으면 max-width 가 자른다 */
  function fitBox(d, rCls){
    try{
      const hd=d.closest("header"); if(!hd) return;
      d.classList.remove("ims-drop-l"); if(rCls) d.classList.remove(rCls); d.style.removeProperty("left");
      const H=hd.getBoundingClientRect();
      if(rCls && d.getBoundingClientRect().right>H.right-4) d.classList.add(rCls);
      if(d.getBoundingClientRect().left<H.left+4){ if(rCls) d.classList.remove(rCls); d.classList.add("ims-drop-l"); }
      // 왼쪽 맞춤으로도 오른쪽 끝을 넘으면(폭 좁은 폰에서 줄 가운데 메뉴) 넘는 만큼 왼쪽으로 민다 · 머리 왼쪽 끝은 넘지 않게 · px 은 펼침 자기 배율로 나눈다(zoom 110 %)
      const r=d.getBoundingClientRect();
      if(r.right>H.right-4){ const sh=Math.min(r.right-(H.right-4), r.left-(H.left+4)); const k=(d.offsetWidth? r.width/d.offsetWidth : 1)||1;
        if(sh>0){ d.classList.add("ims-drop-l"); d.style.setProperty("left", (-sh/k).toFixed(1)+"px", "important"); } }
    }catch(e){}
  }
  function hdrFitCss(){
    if(document.getElementById("imsHdrFitCss")) return;
    const st=document.createElement("style"); st.id="imsHdrFitCss";
    st.textContent='header .ims-acct{position:relative;display:flex;align-items:center}'
      +'header .ims-acct-btn{display:flex;align-items:center;gap:6px;border:0;background:none;padding:6px 8px;color:var(--muted,#6b7280);max-width:280px}'
      +'header .ims-acct-btn .who{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
      +'header .ims-acct-btn .car{font-size:10px}'
      +'header .ims-acct-btn:hover,header .ims-acct.open>.ims-acct-btn{background:var(--ims-hover,#f2f4f8);color:var(--ink,#1e2430)}'
      +'header .ims-acct-drop{display:none;position:absolute;right:0;top:calc(100% + 4px);z-index:30;min-width:200px;max-width:calc(100vw - 24px);background:var(--ims-surface,#fff);border:1px solid var(--ims-line-strong,#e3e6eb);border-radius:12px;box-shadow:0 12px 32px var(--ims-shadow,rgba(15,20,30,.16));padding:6px}'
      +'header .ims-acct.open>.ims-acct-drop{display:block}'
      +'header .ims-acct-drop button{display:block;width:100%;text-align:left;border:0;background:none;padding:9px 13px;border-radius:8px;font-size:13.5px;font-weight:600;color:var(--ims-ink-2,#1e2430)}'
      +'header .ims-acct-drop button:hover{background:var(--ims-hover,#f2f4f8)}'
      +'header .ims-theme{display:flex;align-items:center;gap:4px;padding:5px 7px 9px;margin:0 0 4px;border-bottom:1px solid var(--ims-line-strong,#e3e6eb)}'   // nav v21
      +'header .ims-theme .lbl{margin-right:auto;padding-right:8px;font-size:10.5px;font-family:var(--mono,monospace);text-transform:uppercase;letter-spacing:.04em;color:var(--muted,#6b7280)}'
      +'header .ims-acct-drop .ims-theme button{display:inline-block;width:auto;padding:5px 9px;border:1px solid var(--ims-line-strong,#e3e6eb);border-radius:7px;font-size:12px;font-weight:600;color:var(--ims-ink-2,#1e2430);background:none}'
      +'header .ims-acct-drop .ims-theme button:hover{background:var(--ims-hover,#f2f4f8)}'
      +'header .ims-acct-drop .ims-theme button.on{background:var(--ims-sel-bg,#eef3ff);color:var(--ims-brand,#3b5bdb);border-color:var(--ims-brand,#3b5bdb)}'
      +'header .ims-acct-build{display:flex;flex-direction:column;gap:2px;border-top:1px solid var(--ims-line-strong,#e3e6eb);margin:4px 6px 0;padding:8px 7px 4px;color:var(--muted,#6b7280)}'
      +'header .ims-acct-build span{font-size:10.5px !important;white-space:normal}'
      +'header .ims-drop.ims-drop-r{left:auto;right:0}'
      +'header .ims-grp>.ims-drop.ims-drop-l,header .ims-acct>.ims-acct-drop.ims-drop-l{left:0 !important;right:auto !important}'   // nav v24
      +'header .ims-drop{max-width:calc(100vw - 24px)}'
      +'@media (max-width:600px){header .ims-drop a{white-space:normal}}'
      +'.ims-tabs{flex-wrap:wrap}';
    document.head.appendChild(st);
  }
  function buildAcctMenu(){
    if(hereMode!=="ims" || document.getElementById("imsAcct")) return;
    const who=document.getElementById("who"), lo=document.getElementById("logoutBtn");
    if(!who || !lo) return;
    hdrFitCss();
    const wrap=document.createElement("div"); wrap.id="imsAcct"; wrap.className="ims-acct";
    const btn=document.createElement("button"); btn.type="button"; btn.className="ims-acct-btn";
    btn.setAttribute("aria-haspopup","true"); btn.setAttribute("aria-expanded","false"); btn.title="Account";
    who.parentNode.insertBefore(wrap, who);
    btn.appendChild(who);
    const car=document.createElement("span"); car.className="car"; car.textContent="\u25BE"; btn.appendChild(car);
    const drop=document.createElement("div"); drop.className="ims-acct-drop";
    if(themeAllowed){   // nav v21 · 판정 1277 — 이름 펼침 맨 위 · 누르면 펼침은 열린 채(바뀐 것을 바로 본다)
      const row=document.createElement("div"); row.id="imsTheme"; row.className="ims-theme"; row.setAttribute("role","group"); row.setAttribute("aria-label","Theme");
      row.innerHTML='<span class="lbl">Theme</span>'+[["auto","Auto","Follow this device's light / dark setting"],["light","Light","Light"],["dark","Dark","Dark"]]
        .map(([v,l,t])=>'<button type="button" data-theme-set="'+v+'" title="'+esc(t)+'">'+l+'</button>').join("");
      row.addEventListener("click",(e)=>{ const b=e.target.closest("button[data-theme-set]"); if(!b) return; e.stopPropagation(); themeSet(b.getAttribute("data-theme-set")); });
      drop.appendChild(row);
    }
    const pw=document.getElementById("imsPwBtn");
    [pw, lo].forEach(el=>{ if(el){ el.removeAttribute("style"); el.className=""; drop.appendChild(el); } });
    const info=document.createElement("div"); info.className="ims-acct-build"; info.title="Build (screen · ims-auth.js)";
    const bt=document.getElementById("buildTag"); if(bt) info.appendChild(bt);
    const at=document.querySelector("header .ims-authtag"); if(at) info.appendChild(at);
    drop.appendChild(info);
    wrap.appendChild(btn); wrap.appendChild(drop);
    themePaint();
    const setOpen=(on)=>{ wrap.classList.toggle("open",on); btn.setAttribute("aria-expanded",on?"true":"false"); if(on) fitBox(drop, null); };   // nav v24 — 왼쪽 밖이면 왼쪽 맞춤
    btn.addEventListener("click",(e)=>{ e.stopPropagation(); setOpen(!wrap.classList.contains("open")); });
    drop.addEventListener("click",(e)=>{ if(e.target.closest("button")) setOpen(false); });
    document.addEventListener("click",(e)=>{ if(!wrap.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown",(e)=>{ if(e.key==="Escape") setOpen(false); });
    try{ setHeaderVars(); }catch(e){}
  }

  async function resolveIdentity(){
    const {data:{user}}=await sb.auth.getUser();
    if(!user){ loginErr("Could not verify session."); return false; }
    const {data,error}=await sb.from("ims_staff").select("*").eq("auth_user_id",user.id).maybeSingle();
    if(error){ loginErr("Staff lookup failed: "+error.message); return false; }
    if(!data){ loginErr("This account is not registered. Please contact your administrator."); await sb.auth.signOut(); return false; }
    if(data.is_active===false){ loginErr("This account is inactive."); await sb.auth.signOut(); return false; }

    // ⭐ 판정은 DB 한 곳 — ims_access() (security definer · 호출자 = auth.uid()). 화면은 role/perms 를 직접 가르지 않는다.
    //    실패(네트워크·RPC 오류) = 로그인 막음 · signOut 은 안 한다(새로고침으로 다시 시도) — 조용히 전부 열지 않는다.
    //    null = 행 없음·비활성(위에서 이미 걸렀으니 여기 오면 DB 와 화면이 어긋난 것) — 막고 signOut.
    const acc=await sb.rpc("ims_access");
    if(acc.error){ loginErr("Access check failed: "+acc.error.message+" — reload to try again."); return false; }
    if(!acc.data || typeof acc.data!=="object"){ loginErr("Your access could not be determined. Please contact your administrator."); await sb.auth.signOut(); return false; }
    access=acc.data;
    access.modes=Array.isArray(access.modes)?access.modes:[];
    access.screens=(access.screens&&typeof access.screens==="object")?access.screens:{};

    if(opts.requireManager && !["manager","supervisor","admin"].includes(data.role)){
      loginErr("This screen is for managers and admins only."); await sb.auth.signOut(); return false;
    }
    // 화면 값 게이트 — requireScreen:'purchasing' 등(옛 이름 requirePerm 도 같은 뜻으로 받는다 · 값 어휘는 ims_perm_catalog 의 것)
    const need=opts.requireScreen||opts.requirePerm;
    if(need && !access.screens[need]){
      loginErr("You don't have access to this screen. Please contact your administrator.");
      await sb.auth.signOut(); return false;
    }
    me=data;
    me.access=access;      // 화면이 me.access.screens.purchasing === 'read' · me.access.warehouses 로 묻는다 (기존 칸은 그대로)
    return true;
  }


  /* ---- bfcache fix: pages restored from back-forward cache resume with dead
     in-flight requests (spinners hang forever). Force a clean reload on restore. ---- */
  window.addEventListener("pageshow", function(e){ if(e.persisted) location.reload(); });

  /* ═══════════════════════════════════════════════════════════════
     헤더 — 로고 · 모드 · 윗줄 펼침 · WMS 탭 줄 · ☰ (2026-09-30 lay-1)
     ⭐ 판정은 ims_access() 가 했다 — 여기서는 그 결과만 읽는다(role·perms 를 다시 가르지 않는다)
     ═══════════════════════════════════════════════════════════════ */
  function visibleItems(){ const scr=(access&&access.screens)||{}; return items.filter(it=>!it[2] || !!scr[it[2]]); }
  // 모드에 들어갈 수 있나 — 'pos' 는 DB 모드가 아니라 ims 모드로 들어간다(위 items 주석 · 판정 거리 ①)
  function canEnter(m){ const ms=(access&&access.modes)||[]; return m==="pos" ? ms.includes("ims") : ms.includes(m); }
  // 모드 후보 = 들어갈 수 있고 + 보이는 화면이 하나 이상 (2026-09-17 규칙 그대로 · 모드 셋으로)
  function modeCandidates(vis){ return modeDefs.filter(([m])=>canEnter(m) && vis.some(it=>it[3]===m)); }
  // 그 모드의 첫 보이는 화면 — items 순서라 IMS 는 Dashboard · WMS 는 Split & Waves 부터(wms_manage 없으면 Picking · 판정 173) · POS 는 pos.html (판정 163)
  function firstOfMode(vis,m){ return vis.find(it=>it[3]===m)||null; }
  // 문이 쓴다 — 로그인 뒤 그 사람의 첫 모드 첫 화면 주소 · 하나도 없으면 null (판정 163 · R8)
  function firstScreen(){ if(!access) return null; const vis=visibleItems(); for(const [m] of modeCandidates(vis)){ const f=firstOfMode(vis,m); if(f) return f[1]; } return null; }

  /* 헤더 왼쪽 — .brand 자리에 로고 · 그 뒤 모드 셋(둘 이상일 때만) · IMS 면 윗줄 펼침 · 빌드 표시 뒤에 공통 js 판
     ⚠️ 화면 파일은 안 고친다 — 기존 <header> 안에 그려 넣는다. <header> 가 없으면 조용히 아무것도 안 한다.
     ⚠️ ☰ Menu(button[title="Main menu"])는 IMS · POS 에서 **감춘다**(지우지 않는다 · 화면 파일 무접촉). WMS 는 그대로(판정 160). */
  function setupHeader(vis){
    const header=document.querySelector("header");
    if(!header || header.querySelector(".ims-logo")) return;
    header.classList.add("ims-hdr","ims-hdr-"+hereMode);
    try{ hdrFitCss(); }catch(e){}   // nav v17 — 탭 줄 줄바꿈 · 펼침 맞춤
    const modes=modeCandidates(vis);
    // 로고 → 지금 모드의 첫 화면(IMS 면 Dashboard) · 지금 모드에 못 들어가는 사람(WMS 직원이 IMS 주소를 친 경우)은 그 사람의 첫 화면
    const homeOf=canEnter(hereMode)?firstOfMode(vis,hereMode):null;
    const logoHref=(homeOf&&homeOf[1])||firstScreen()||"index.html";
    const logo=document.createElement("a"); logo.className="ims-logo"; logo.href=logoHref; logo.title="Home";
    logo.innerHTML='<img src="asung-logo-dark.png" alt="ASUNG">';
    const brand=header.querySelector(".brand");
    if(brand){ brand.textContent=""; brand.classList.add("ims-brand"); brand.appendChild(logo); }
    else header.insertAdjacentElement("afterbegin", logo);
    let anchor=brand||logo;
    if(modes.length>1){
      const mn=document.createElement("nav"); mn.className="ims-modes"; mn.setAttribute("aria-label","Mode");
      mn.innerHTML=modes.map(([m,label])=>{
        const first=firstOfMode(vis,m); const on=(m===hereMode);
        return `<a href="${esc(first[1])}" class="mode${on?" cur":""}"${on?' aria-current="true"':""} title="Switch to ${label}">${label}</a>`;
      }).join("");
      anchor.insertAdjacentElement("afterend", mn); anchor=mn;
    }
    // 빌드 표시 — 화면의 #buildTag(화면 판) 바로 뒤에 공통 js 판을 작게 (화면이 뒤에 textContent 를 써도 안 지워진다 · 별 요소)
    const tag=document.createElement("span"); tag.className="dim ims-authtag"; tag.title="ims-auth.js build"; tag.textContent=IMS_AUTH_BUILD;
    const bt=document.getElementById("buildTag");
    const acctInfo=header.querySelector("#imsAcct .ims-acct-build");   // nav v17 — 이름 펼침이 먼저 섰으면 그 안으로
    if(acctInfo) acctInfo.appendChild(tag);
    else if(bt && bt.parentNode===header) bt.insertAdjacentElement("afterend", tag); else anchor.insertAdjacentElement("afterend", tag);
    // ☰ — IMS · POS 는 감춘다(내용이 윗줄 펼침 · POS 는 화면 하나) · WMS 는 setupNavMenu 가 그대로 쓴다
    const menuBtn=header.querySelector('button[title="Main menu"]');
    if(menuBtn && hereMode!=="wms") menuBtn.style.display="none";
    if(hereMode==="wms"){ try{ wmsTasksButton(header, menuBtn); }catch(e){} }   // nav v28 · 판정 1709
    if(hereMode==="ims"){
      const nav=renderTopNav(vis);
      if(nav){
        const sp=header.querySelector(".sp");
        if(sp) sp.insertAdjacentElement("beforebegin", nav); else header.appendChild(nav);
        wireDropdowns(nav);
        if(nav.querySelector("#imsAcBadge")) actionBadge();   // nav v15
      }
    }
  }

  /* nav v15 — Action Centre 메뉴 배지(ac-count-1 · Caleb 2026-11-06 「바깥에서 Action Centre 메뉴에도 번호가 잡혀야」)
     · 숫자 = ims_action_counts(null).total(All branches · Action Centre 기본 거르기와 같다) · 같은 직원 · 2 분 안이면 sessionStorage 값을 쓴다(화면마다 부르지 않는다)
     · 0 · 실패 · 함수 없음 → 숨김(조용히 · 로그인을 막지 않는다) · Action Centre 화면은 window.imsActionBadgeSet(total) 로 같은 숫자를 바로 넣는다 */
  const AC_KEY="ims_ac_counts_v1", AC_TTL=120000;
  function actionBadgePaint(n){
    const b=document.getElementById("imsAcBadge"); if(!b) return;
    n=Number(n)||0;
    if(!document.getElementById("imsAcCss")){
      const st=document.createElement("style"); st.id="imsAcCss";
      st.textContent='.ims-acbadge{display:inline-block;min-width:18px;padding:0 6px;margin-left:6px;border-radius:9px;background:#e03131;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center;vertical-align:middle}';
      document.head.appendChild(st);
    }
    if(n>0){ b.textContent=n>99?"99+":String(n); b.hidden=false; } else { b.textContent=""; b.hidden=true; }
  }
  function actionBadgeSave(n){
    try{ sessionStorage.setItem(AC_KEY, JSON.stringify({t:Date.now(), who:(me&&me.id)||"", n:Number(n)||0})); }catch(e){}
  }
  async function actionBadge(){
    try{
      const c=JSON.parse(sessionStorage.getItem(AC_KEY)||"null");
      if(c && c.who===((me&&me.id)||"") && Date.now()-c.t<AC_TTL){ actionBadgePaint(c.n); return; }
    }catch(e){}
    try{
      const {data,error}=await sb.rpc("ims_action_counts",{p_warehouse_id:null});
      if(error||!data){ actionBadgePaint(0); return; }
      actionBadgeSave(data.total); actionBadgePaint(data.total);
    }catch(e){ actionBadgePaint(0); }
  }
  window.imsActionBadgeSet=function(n){ actionBadgeSave(n); actionBadgePaint(n); };
  /* nav v28 — WMS 「Tasks (n)」(판정 1709) · 창고 직원이 자기 Task 를 본다 · 창구는 열쇠 없음(활성 직원) · DB 무변 */
  const WT_KEY="ims_wms_tasks_v1";
  function wmsTasksButton(header, menuBtn){
    if(header.querySelector("#imsWmsTasks")) return;
    const b=document.createElement("button"); b.id="imsWmsTasks"; b.type="button"; b.title="Tasks assigned to you";
    b.style.cssText="margin-left:8px;border:1px solid #d1d5db;background:#fff;border-radius:10px;padding:6px 10px;font:inherit;font-weight:700;cursor:pointer;color:#1f2933";
    b.innerHTML='Tasks <span id="imsWmsTasksN" hidden style="display:inline-block;min-width:18px;padding:0 6px;margin-left:4px;border-radius:9px;background:#e03131;color:#fff;font-size:11px;line-height:18px;text-align:center"></span>';
    if(menuBtn) menuBtn.insertAdjacentElement("beforebegin", b); else header.appendChild(b);
    b.onclick=()=>wmsTasksOpen();
    wmsTasksCount(false);
  }
  async function wmsTasksCount(fresh){
    const paint=n=>{ const e=document.getElementById("imsWmsTasksN"); if(!e) return; n=Number(n)||0; if(n>0){ e.textContent=n>99?"99+":String(n); e.hidden=false; } else { e.textContent=""; e.hidden=true; } };
    if(!fresh){ try{ const c=JSON.parse(sessionStorage.getItem(WT_KEY)||"null"); if(c && c.who===((me&&me.id)||"") && Date.now()-c.t<120000){ paint(c.n); return; } }catch(e){} }
    try{
      const {data,error}=await sb.rpc("cal_task_my_count");   // nav v30 · 1742
      const n=(!error && data) ? (Number(data.total)||0) : 0;
      try{ sessionStorage.setItem(WT_KEY, JSON.stringify({t:Date.now(), who:(me&&me.id)||"", n})); }catch(e){}
      paint(n);
    }catch(e){ paint(0); }
  }
  async function wmsTasksOpen(){
    let ov=document.getElementById("imsWmsTasksOv");
    if(!ov){
      ov=document.createElement("div"); ov.id="imsWmsTasksOv";
      ov.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:60px 12px;overflow:auto";
      ov.onclick=e=>{ if(e.target===ov) ov.remove(); };
      document.body.appendChild(ov);
    }
    ov.innerHTML='<div style="background:#fff;color:#1f2933;border-radius:14px;max-width:820px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.25)"><div style="display:flex;align-items:center;padding:12px 16px;border-bottom:1px solid #e5e7eb"><b style="font-size:16px">My tasks</b><span style="flex:1"></span><button type="button" id="imsWtClose" style="border:1px solid #d1d5db;background:#fff;border-radius:8px;padding:4px 10px;font:inherit;cursor:pointer">Close</button></div><div id="imsWtBody" style="padding:12px 16px;font-size:13.5px">Loading…</div></div>';
    document.getElementById("imsWtClose").onclick=()=>ov.remove();
    const body=document.getElementById("imsWtBody");
    const t0=new Date(), d=n=>{ const x=new Date(t0); x.setDate(x.getDate()+n); return x.toISOString().slice(0,10); };
    const [a,b2,nz]=await Promise.all([ sb.rpc("cal_tasks",{p_from:d(-62),p_to:d(0)}), sb.rpc("cal_tasks",{p_from:d(1),p_to:d(30)}), sb.rpc("cal_task_notices").then(r=>r,e=>({error:e})) ]);
    const err=a.error||b2.error;
    if(err){ body.innerHTML='<div style="color:#b91c1c">'+esc(err.message)+'</div>'; return; }
    const meId=a.data.me && a.data.me.id, today=a.data.today;
    const rows=[...(a.data.tasks||[]),...(b2.data.tasks||[])]
      .filter((t,i,all)=>t.kind!=="notice" && (typeof t.mine==="boolean" ? t.mine : (t.assignee && t.assignee.id===meId)) && t.status==="open" && all.findIndex(z=>z.id===t.id)===i)
      .sort((x,y)=>x.date.localeCompare(y.date)||String(x.start_time||"").localeCompare(String(y.start_time||"")));
    const when=t=>t.date<today?'<span style="color:#b91c1c;font-weight:700">'+esc(t.date)+' · overdue</span>':(t.date===today?'<b>Today</b>':esc(t.date));
    const cell="padding:7px 6px;vertical-align:top";
    /* nav v30 — 공지(1736 ~ 1750) · 창구가 없거나 실패하면 공지 칸만 빠진다 */
    const NZ=(!nz.error && nz.data)?nz.data:{unread:[],received:[],posted:[]};
    const AUD={all:"All staff",toronto:"Toronto",edmonton:"Edmonton",warehouse:"Warehouse",office:"Office"};
    const day=x=>esc(String(x||"").slice(0,10));
    const h2=t=>'<div style="font-weight:700;font-size:13px;margin:14px 0 6px">'+t+'</div>';
    let top="";
    const un=(NZ.unread||[]).filter(t=>t.can&&t.can.read);
    if(un.length) top+=h2("Notices to read")+un.map(t=>'<div style="border:1px solid #fcd34d;background:#fffbeb;border-radius:10px;padding:9px 11px;margin-bottom:8px"><div style="display:flex;gap:8px;align-items:flex-start"><div style="flex:1"><b>'+esc(t.title)+'</b>'
      +'<div style="font-size:11.5px;color:#6b7280">from '+esc((t.created_by&&t.created_by.name)||"")+' · '+day(t.created_at)+(t.ends_on?' · until '+esc(t.ends_on):'')+'</div>'
      +(t.notes?'<div style="white-space:pre-wrap;color:#3e4c59;margin-top:4px">'+esc(t.notes)+'</div>':'')+'</div>'
      +'<button type="button" data-wtread="'+esc(t.id)+'" style="border:0;background:#16a34a;color:#fff;border-radius:8px;padding:6px 12px;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap">Got it</button></div></div>').join("");
    let bottom="";
    const rec=NZ.received||[];
    if(rec.length) bottom+=h2("Recent notices <span style=\"font-weight:400;color:#6b7280;font-size:12px\">— last 30 days</span>")+rec.map(t=>'<details style="border-top:1px solid #e5e7eb;padding:6px 0"><summary style="cursor:pointer"><b>'+esc(t.title)+'</b> <span style="font-size:11.5px;color:#6b7280">· from '+esc((t.created_by&&t.created_by.name)||"")+' · '+day(t.created_at)
      +(t.read_at?' · read '+day(t.read_at):t.status==="done"?' · closed':t.ended?' · ended':'')+'</span></summary>'+(t.notes?'<div style="white-space:pre-wrap;color:#3e4c59;margin:4px 0 2px">'+esc(t.notes)+'</div>':'<div style="color:#6b7280;font-size:12px">No more text.</div>')+'</details>').join("");
    const po=NZ.posted||[];
    if(po.length) bottom+=h2("Notices I posted")+po.map(t=>{ const r=t.read||{n:0,m:0,unread:[]}, nu=(r.unread||[]).map(x=>x.name);
      return '<div style="border-top:1px solid #e5e7eb;padding:6px 0"><b>'+esc(t.title)+'</b> <span style="font-size:11.5px;color:#6b7280">· to '+esc(AUD[t.audience]||"")+' · '+day(t.created_at)+(t.status==="done"?' · closed':t.ended?' · ended':'')+'</span>'
        +'<div style="font-size:12px;color:#3e4c59">'+(Number(r.n)||0)+' of '+(Number(r.m)||0)+' read'+(nu.length?' · not read yet: '+esc(nu.join(", ")):' · everyone has read it')+'</div></div>'; }).join("");
    body.innerHTML=top+(top?h2("My tasks"):"")+(rows.length?'<table style="width:100%;border-collapse:collapse"><thead><tr style="text-align:left;color:#6b7280;font-size:11.5px"><th style="'+cell+'">When</th><th style="'+cell+'">Task</th><th style="'+cell+'">With</th><th style="'+cell+'">From</th><th style="'+cell+'"></th></tr></thead><tbody>'
      +rows.map(t=>'<tr style="border-top:1px solid #e5e7eb"><td style="'+cell+';white-space:nowrap">'+when(t)+(t.all_day?'':' '+esc(t.start_time||''))+'</td>'
        +'<td style="'+cell+'"><b>'+esc(t.title)+'</b>'+((t.category&&t.category.name)?' <span style="font-size:11px;border:1px solid #d1d5db;border-radius:6px;padding:0 5px;color:#52606d">'+esc(t.category.name)+'</span>':'')
        +(t.notes?'<div style="white-space:pre-wrap;color:#3e4c59;margin-top:2px">'+esc(t.notes)+'</div>':'')
        +((t.link&&t.link.label)?'<div style="font-size:11.5px;color:#6b7280">'+esc(t.link.label)+'</div>':'')+'</td>'
        +'<td style="'+cell+';font-size:12px;color:#52606d">'+esc((t.assignees||[]).filter(x=>x.id!==meId).map(x=>x.name).join(", "))+'</td>'
        +'<td style="'+cell+';font-size:12px">'+(t.created_by&&t.created_by.id===meId?'<span style="color:#6b7280">me</span>':esc((t.created_by&&t.created_by.name)||''))+'</td>'
        +'<td style="'+cell+'">'+(t.can&&t.can.complete?'<button type="button" data-wtdone="'+esc(t.id)+'" style="border:0;background:#16a34a;color:#fff;border-radius:8px;padding:5px 10px;font:inherit;font-weight:700;cursor:pointer">Mark done</button>':'')+'</td></tr>').join("")
      +'</tbody></table><div style="font-size:12px;color:#6b7280;margin-top:8px">Open tasks assigned to you — overdue and today first, then the next 30 days. A task shared with others is done for everyone once one person marks it done.</div>'
      :'<div style="color:#6b7280">No open tasks assigned to you.</div>')+bottom;
    body.querySelectorAll("[data-wtread]").forEach(btn=>btn.onclick=async()=>{
      btn.disabled=true;
      const {error}=await sb.rpc("cal_task_read",{p_id:btn.dataset.wtread});
      if(error){ btn.disabled=false; alert(error.message); return; }
      await wmsTasksCount(true); wmsTasksOpen();
    });
    body.querySelectorAll("[data-wtdone]").forEach(btn=>btn.onclick=async()=>{
      btn.disabled=true;
      const {error}=await sb.rpc("cal_task_set_status",{p_id:btn.dataset.wtdone,p_status:"done"});
      if(error){ btn.disabled=false; alert(error.message); return; }
      await wmsTasksCount(true); wmsTasksOpen();
    });
  }


  /* IMS 윗줄 펼침 — 갈래마다 <div class="ims-grp"><button> + <div class="ims-drop"> · 'action' 처럼 flat 인 갈래는 링크 하나 (판정 153 · 152)
     · 갈래는 보이는 화면이 하나라도 있을 때만 · 지금 화면이 든 갈래는 .cur · 펼침 안 지금 화면 줄도 .cur
     · 자리는 CSS(.ims-grp{position:relative} · .ims-drop{position:absolute}) — getBoundingClientRect 를 안 쓴다(zoom 아래 좌표가 1.1 배 어긋난다) */
  function renderTopNav(vis){
    const curGroup=hereItem?(hereItem[5]||null):null;
    let html="";
    for(const [g,label,flat] of groupDefs){
      const list=vis.filter(it=>it[3]==="ims" && it[5]===g);
      if(!list.length) continue;
      const on=(g===curGroup);
      if(flat){   // 링크 하나 — 갈래에 줄이 둘 이상 생기면 flat 을 false 로 바꾼다(첫 줄만 쓴다)
        const it=list[0]; const c=it[1].toLowerCase()===here;
        const ab=(g==="action")?'<span class="ims-acbadge" id="imsAcBadge" hidden></span>':"";   // nav v15
        html+=`<a class="ims-grpbtn flat${c?" cur":""}" href="${esc(it[1])}"${c?' aria-current="page"':""}>${esc(label)}${ab}</a>`;
        continue;
      }
      html+=`<div class="ims-grp${on?" cur":""}" data-grp="${g}"><button type="button" class="ims-grpbtn" aria-haspopup="true" aria-expanded="false">${esc(label)}<span class="car" aria-hidden="true">▾</span></button><div class="ims-drop" role="menu">`
        + list.map(it=>{ const c=it[1].toLowerCase()===here; return `<a role="menuitem" href="${esc(it[1])}" class="${c?"cur":""}"${c?' aria-current="page"':""}>${esc(it[0])}</a>`; }).join("")
        + '</div></div>';
    }
    if(!html) return null;
    const nav=document.createElement("nav"); nav.className="ims-top"; nav.setAttribute("aria-label","Screens");
    nav.innerHTML=html;
    return nav;
  }
  /* 펼침 열고 닫기 — 여는 일은 **여기 한 곳**(판정 168 · 2026-09-30 밤 · lay-1b) · 상태는 .ims-grp.open 하나(aria-expanded 함께)
     · 마우스(pointerType mouse): 올리면 열린다 · 다른 갈래에 올리면 먼저 것이 **즉시** 닫힌다(겹침 0) · 갈래 밖으로 나가면 CLOSE_MS 뒤 닫힌다 ·
       그 사이 같은 갈래(단추 · 펼침)로 다시 들어오면 예약 취소(단추와 펼침 사이 4px 틈 — 옛 CSS 「다리」의 몫) · 단추를 눌러도 닫지 않는다(올려서 이미 열려 있다 · 깜빡임 방지 · R2)
     · 터치 · 펜: 올리기 없음 · 단추 클릭으로 열고 닫는다(토글) · 키보드(Enter · Space) 도 클릭과 같다
       ⚠️ 어느 손가락인지는 click 의 pointerType 이 아니라 **pointerdown 에서 기억**한다 — click 이 PointerEvent 가 아닌 브라우저가 있다(짐작 · Firefox · Safari 옛 판) · pointerdown 이 없었으면(키보드) 토글
       ⚠️ mouseenter · mouseover 는 쓰지 않는다 — 터치가 흉내 내 보낸다 · pointerenter 는 버블링하지 않아 .ims-grp 마다 단다(펼침은 자식이라 들어가도 leave 가 안 난다)
     · Action Center(flat 링크)에 마우스를 올리면 열린 것이 닫힌다(옆으로 지나가며 겹쳐 남지 않게 · R4)
     · 바깥 클릭 · Esc → 전부 닫힘 · nav 마다 한 번만 단다(_imsWired)
     ⚠️ [실사고 2026-09-30 밤 · Caleb 화면 po.html 크롬] lay-1 은 CSS :hover 로도 열리던 길이 있어 클릭으로 연 Sales 와 올려서 연 Inventory 가 **겹쳤다** — CSS 여는 규칙(hover 미디어 블록)은 지웠다(ims-ui.css) */
  const CLOSE_MS=200;
  function wireDropdowns(nav){
    if(nav._imsWired) return; nav._imsWired=true;
    const grps=Array.from(nav.querySelectorAll(".ims-grp"));
    let closeTimer=null, pendingGrp=null, lastPointer=null;
    const cancelClose=()=>{ if(closeTimer){ clearTimeout(closeTimer); } closeTimer=null; pendingGrp=null; };
    const setOpen=(g,on)=>{ g.classList.toggle("open",on); const b=g.querySelector(".ims-grpbtn"); if(b) b.setAttribute("aria-expanded",on?"true":"false"); if(on) fitDrop(g); };
    /* nav v17 — 펼침이 머리 오른쪽 끝을 넘으면 오른쪽에 맞춘다(같은 좌표계끼리 견준다 — zoom 아래에서도 머리 · 펼침 둘 다 getBoundingClientRect) */
    const fitDrop=(g)=>{ const d=g.querySelector(".ims-drop"); if(d) fitBox(d, "ims-drop-r"); };   // nav v24 — 왼쪽 밖도 본다(fitBox)
    const closeAll=()=>{ cancelClose(); grps.forEach(g=>setOpen(g,false)); };
    const openOnly=(g)=>{ cancelClose(); grps.forEach(x=>{ if(x!==g) setOpen(x,false); }); setOpen(g,true); };
    const scheduleClose=(g)=>{ cancelClose(); pendingGrp=g; closeTimer=setTimeout(()=>{ closeTimer=null; if(pendingGrp===g) setOpen(g,false); pendingGrp=null; },CLOSE_MS); };
    grps.forEach(g=>{
      const b=g.querySelector(".ims-grpbtn");
      g.addEventListener("pointerenter",(e)=>{ if(e.pointerType!=="mouse") return; openOnly(g); });
      g.addEventListener("pointerleave",(e)=>{ if(e.pointerType!=="mouse") return; if(g.classList.contains("open")) scheduleClose(g); });
      b.addEventListener("pointerdown",(e)=>{ lastPointer=e.pointerType||null; });
      b.addEventListener("click",(e)=>{
        e.stopPropagation();
        const pt=lastPointer; lastPointer=null;
        if(pt==="mouse"){ openOnly(g); return; }                                     // 올려서 이미 열려 있다 — 눌러도 그대로
        const was=g.classList.contains("open"); closeAll(); if(!was) setOpen(g,true); // 터치 · 펜 · 키보드 — 토글 · 한 번에 하나
      });
    });
    nav.querySelectorAll(".ims-grpbtn.flat").forEach(a=>a.addEventListener("pointerenter",(e)=>{ if(e.pointerType==="mouse") closeAll(); }));
    document.addEventListener("click",(e)=>{ if(!nav.contains(e.target)) closeAll(); });
    document.addEventListener("keydown",(e)=>{ if(e.key==="Escape") closeAll(); });
  }

  /* 헤더 높이 변수 — 화면이 빼 쓴다
     --ims-hdr-h     헤더 전체 높이(sticky)
     --ims-hdr-extra 헤더가 두 줄로 꺾였을 때 늘어난 만큼(윗줄 펼침이 둘째 줄로 내려간 높이) · 한 줄이면 0px — ims-ui.css 의 .list{top} 이 더한다
     --ims-tabs-h    「헤더 아래에서 내용이 밀린 만큼」 = extra + 탭 줄 높이(IMS Purchasing · Sales 문서 화면 · WMS) — po · so · so-invoices · so-payments · so-credits 의 .list .rows max-height 가 빼 쓴다(옛 뜻 그대로 · 탭 줄이 없는 화면에서는 extra 뿐)
     ⚠️ 좁은 폭: 윗줄 펼침이 로고와 같은 줄에 못 서면(nav.offsetTop 이 로고 아래) header.ims-wrap 을 달아 둘째 줄 **전체**로 내린다(가로 스크롤이 아니다) — 이름 · Sign Out 은 첫 줄 오른쪽에 남는다 */
  let hdrTimer=null;
  function setHeaderVars(){
    const header=document.querySelector("header"); if(!header) return;
    const root=document.documentElement.style;
    const nav=header.querySelector(".ims-top");
    let extra=0;
    if(nav){
      header.classList.remove("ims-wrap");
      const brand=header.querySelector(".ims-brand")||header.querySelector(".ims-logo");
      if(brand && nav.offsetTop>=brand.offsetTop+brand.offsetHeight) header.classList.add("ims-wrap");
      const d=nav.style.display; nav.style.display="none"; const h1=header.offsetHeight; nav.style.display=d; const h2=header.offsetHeight;
      extra=Math.max(0,h2-h1);
    }
    root.setProperty("--ims-hdr-extra", extra+"px");
    const tabs=document.getElementById("imsTabs");
    root.setProperty("--ims-tabs-h", (extra+(tabs?tabs.offsetHeight:0))+"px");
    root.setProperty("--ims-hdr-h", header.offsetHeight+"px");
  }

  /* ---- 탭 줄 = 지금 화면 갈래의 탭 (헤더 바로 아래 한 줄 · 2026-09-17 · 모드 부분은 2026-09-30 헤더로 올라갔다 — 판정 160) ----
     · 탭 = items 다섯째 칸 true 이고 **지금 화면과 같은 모드 · 같은 갈래**인 보이는 화면 · 지금 화면이 그중 하나일 때만 그린다(lay-1 전 규칙 — Suppliers 처럼 같은 갈래라도 탭 아닌 화면에서는 줄이 서지 않는다)
     · IMS: Purchasing · Sales 의 문서 화면 열 줄(판정 169 · lay-1c) · WMS: 일곱 · POS: 없음(판정 159) · 갈래 없는 화면(Dashboard): 없음
     · 지금 화면은 .cur 로 눌리지 않는다 · 그냥 링크다(화면이 통째로 다시 뜬다)
     ⚠️ sticky 가 아니다 — 헤더(sticky)만 남고 이 줄은 함께 스크롤된다(lay-1 전과 같다). 높이는 setHeaderVars 가 --ims-tabs-h 에 더한다. 모양은 ims-ui.css 「탭 줄」 구역(.ims-tabs). */
  function setupTabs(vis){
    const header=document.querySelector("header");
    if(!header || document.getElementById("imsTabs") || hereMode==="pos") return;
    const curGroup=hereItem?(hereItem[5]||null):null;
    if(!curGroup) return;
    const tabs=vis.filter(it=>it[4]===true && it[3]===hereMode && (it[5]||null)===curGroup);
    if(!tabs.some(it=>it[1].toLowerCase()===here)) return;
    const gdef=groupDefs.find(([g])=>g===curGroup);
    const glabel=gdef?gdef[1]:(curGroup==="warehouse"?"Warehouse":curGroup);
    const nav=document.createElement("nav"); nav.id="imsTabs"; nav.className="ims-tabs"; nav.setAttribute("aria-label",glabel+" screens");
    nav.innerHTML=tabs.map(it=>{
      const on=it[1].toLowerCase()===here;
      return `<a href="${esc(it[1])}" class="${on?"cur":""}"${on?' aria-current="page"':""}>${esc(it[0])}</a>`;
    }).join("");
    header.insertAdjacentElement("afterend", nav);
  }

  /* ---- ☰ Menu — WMS 화면만 (판정 160 · 내용은 WMS 화면만 · IMS 로 가는 길은 모드 단추 하나) ----
     IMS · POS 에서는 setupHeader 가 단추를 감췄다 — 여기서는 그리지 않는다.
     ⚠️ 자리를 getBoundingClientRect + scrollY 로 잡는다 — WMS 는 zoom 밖(100%)이라 어긋나지 않는다. IMS · POS(110%)에서 이 코드를 되살리려면 CSS 자리로 바꿔야 한다. */
  function setupNavMenu(vis){
    const btn=document.querySelector('button[title="Main menu"]');
    if(!btn || btn._imsNav || hereMode!=="wms") return;
    btn._imsNav=true;
    const list=vis.filter(it=>it[3]==="wms");
    if(!document.getElementById("imsNavCss")){
      const st=document.createElement("style"); st.id="imsNavCss";
      st.textContent='.ims-nav{position:absolute;z-index:2000;background:#fff;border:1px solid #e3e6eb;border-radius:12px;box-shadow:0 12px 32px rgba(15,20,30,.16);padding:6px;min-width:180px;display:none}'
        +'.ims-nav a{display:block;padding:10px 13px;border-radius:8px;font-size:13.5px;font-weight:600;color:#1e2430;text-decoration:none}'
        +'.ims-nav a:hover{background:#f2f4f8}'
        +'.ims-nav a.cur{background:#eef3ff;color:#3b5bdb;pointer-events:none}'
        +'.ims-nav .sep{border-top:1px solid #e3e6eb;margin:4px 6px}';   // nav v12
      document.head.appendChild(st);
    }
    const dd=document.createElement("div"); dd.className="ims-nav";
    dd.innerHTML=list.map(it=>`<a href="${esc(it[1])}" class="${it[1].toLowerCase()===here?"cur":""}">${esc(it[0])}</a>`).join("")
      + '<div class="sep"></div><a href="help.html#ch-04-wms" target="_blank" rel="noopener" title="Open the manual in a new tab">Manual</a>';   // nav v12 · 판정 731
    document.body.appendChild(dd);
    btn.onclick=(e)=>{
      e.stopPropagation();
      const open=dd.style.display==="block";
      if(open){ dd.style.display="none"; return; }
      dd.style.display="block";
      const r=btn.getBoundingClientRect(), w=dd.offsetWidth;
      dd.style.top=(r.bottom+6+window.scrollY)+"px";
      dd.style.left=Math.max(8, Math.min(window.innerWidth-w-8, r.right-w+window.scrollX))+"px";
    };
    document.addEventListener("click",(e)=>{ if(dd.style.display==="block" && !dd.contains(e.target) && e.target!==btn) dd.style.display="none"; });
  }

  /* nav v18 · 판정 1138 — 폰 폭의 문서 화면. CSS 는 @media 안에만 있어 데스크톱은 그대로다.
     · html.ims-m-det = 「상세를 보는 중」 — 목록 줄을 누르거나(위임) #detail 에 진짜 내용이 들어오면 단다 · 「‹ Back to list」 · 화면의 List 단추(data-act="toglist")가 뗀다
     · 접힘: #detail 의 둘째 카드부터, 첫 자식이 h3 인 카드만 · 다시 그려지면 다시 접힌다(화면이 상세를 통째로 다시 그리기 때문 — 짐작이 아니라 화면 코드가 innerHTML 로 그린다)
     · 첫 카드(머리 · 번호 · 상태 · 합계 · 단추)는 접지 않는다 = 「핵심 정보」 */
  const M_Q="(max-width: 760px)";
  function setupMobile(){
    if(hereMode!=="ims" || window._imsMobile) return;
    window._imsMobile=true;
    const mq=window.matchMedia(M_Q);
    if(!document.getElementById("imsMobileCss")){
      const st=document.createElement("style"); st.id="imsMobileCss";
      st.textContent='#imsMBack{display:none}'   /* nav v31 — 데스크톱에서도 숨김(전에는 @media 안에만 있어 넓은 화면에 맨 단추가 보였다 · 폰 폭 상세에서는 아래 html.ims-m-det 규칙이 이긴다) */
        +'@media '+M_Q+'{'
        +'.wrap{flex-direction:column;padding:10px;gap:10px}'
        +'.wrap>.list{width:100% !important;flex:1 1 auto !important;position:static !important;max-height:none !important}'
        +'.wrap>.list .rows{max-height:none !important}'
        +'html.ims-m-det .wrap>.list{display:none !important}'
        +'html:not(.ims-m-det) .wrap>#detail{display:none}'
        +'#detail{width:100%;min-width:0}'
        +'#detail .card table,main .card table,.card>table{display:block;overflow-x:auto;max-width:100%}'
        +'.card table:not(.kv){display:block;overflow-x:auto;max-width:100%}'   /* nav v24 — 한 겹 안의 표도(Action Centre #body 등) · .kv 는 아래 규칙 · #wide 는 아래 !important 가 이긴다 */
        +'header{position:static !important}'   /* nav v24 · 판정 1304 A — 폰에서 머리를 붙이지 않는다 */
        +'nav.tables{position:static !important}'
        +'.seg{flex-wrap:wrap}'   /* nav v24 — 단추 묶음 탭(Backorders · Stock)이 폭을 넘으면 다음 줄로(Emails 가 잘렸다) */
        +'#detail .card.ims-m-fold>:not(h3){display:none !important}'
        +'#detail .card>h3.ims-m-h{cursor:pointer;user-select:none}'
        +'#detail .card>h3.ims-m-h::before{content:"▾  ";color:var(--muted,#6b7280)}'
        +'#detail .card.ims-m-fold>h3.ims-m-h::before{content:"▸  "}'
        +'#detail .card.ims-m-fold{padding-bottom:10px}'
        +'#backWide{display:none !important}'
        +'#wide table,#wide tbody{display:block !important;overflow:visible !important;max-width:100%}'
        +'#wide thead{display:none !important}'
        +'#wide tr{display:flex;flex-wrap:wrap;gap:2px 12px;padding:10px 6px;border-bottom:1px solid var(--ims-line-soft,#eef0f4)}'
        +'#wide td{display:block;border:0 !important;padding:0 !important;white-space:normal !important;font-size:13px;text-align:left !important}'
        +'#wide td:first-child{flex-basis:100%;font-weight:700;font-size:14px}'
        +'#wide td:empty{display:none}'
        +'#imsMBack{display:none}'
        +'html.ims-m-det #imsMBack{display:block;padding:8px 10px 0}'
        +'#imsMBack button{width:100%;border:1px solid var(--line,#e3e6eb);background:var(--ims-surface,#fff);color:var(--ink,#12161c);border-radius:10px;padding:10px;font:inherit;font-size:14px;font-weight:600;text-align:left}'
        /* nav v20 — 상세 안 모양(앞 줄의 표 밀기가 이름표 표 .kv 까지 잘라 값 칸이 안 보였다 · 둘 · 셋 칸 격자 · 재고 숫자 타일 · 머리 단추 줄) */
        +'#detail .card table.kv,main .card table.kv,.card>table.kv{display:table !important;overflow:visible !important;width:100% !important}'
        +'.kv td{word-break:break-word}'
        +'.kv td:first-child{width:38% !important;white-space:normal !important}'
        +'.cols,.sogrid,.pogrid,.cgrid,.invgrid,.dgrid,.socols,.mrow,.arr,.topgrid{grid-template-columns:minmax(0,1fr) !important}'
        +'.topgrid .hero{order:-1;width:auto !important;height:200px !important;margin:12px 12px 0 !important}'
        +'.head .acts,.acts{flex-wrap:wrap}'
        +'.head .acts .hint{flex-basis:100%}'
        +'.nums{grid-template-columns:repeat(3,minmax(0,1fr)) !important}'
        +'.nums span{letter-spacing:0;word-break:break-word}'
        +'.fg{grid-template-columns:110px minmax(0,1fr) !important}'
        +'.fg .full{grid-column:2 !important}'
        +'}';
      document.head.appendChild(st);
    }
    const root=document.documentElement;
    const setDet=(on)=>{ root.classList.toggle("ims-m-det", !!on); };
    const wrap=document.querySelector(".wrap");
    const detail=document.getElementById("detail");
    if(wrap && detail && wrap.contains(detail) && !document.getElementById("imsMBack")){
      const bar=document.createElement("div"); bar.id="imsMBack";
      bar.innerHTML='<button type="button">\u2039 Back to list</button>';
      bar.querySelector("button").onclick=()=>{ setDet(false); window.scrollTo(0,0); };
      wrap.parentNode.insertBefore(bar, wrap);
    }
    // 목록 줄을 누르면 곧바로 상세로(그림이 오기 전 「Loading…」 도 상세 쪽에 보이게)
    document.addEventListener("click",(e)=>{
      if(!mq.matches) return;
      if(e.target.closest(".wrap .list .row")){ setDet(true); window.scrollTo(0,0); return; }
      if(e.target.closest('[data-act="toglist"]')) setDet(false);
    }, true);
    const realContent=(d)=>{ const cards=d.querySelectorAll(".card"); if(cards.length>1) return true; const c=cards[0]; return !!(c && !(c.children.length===1 && c.firstElementChild.classList.contains("msg"))); };
    const fold=()=>{
      if(!detail) return;
      const cards=Array.from(detail.querySelectorAll(":scope .card")).filter(c=>c.closest("#detail")===detail);
      cards.forEach((c,i)=>{
        if(i===0 || c.dataset.mfold) return;
        const h=c.firstElementChild; if(!h || h.tagName!=="H3") return;
        c.dataset.mfold="1"; h.classList.add("ims-m-h");
        if(mq.matches) c.classList.add("ims-m-fold");
        h.addEventListener("click",()=>{ if(mq.matches) c.classList.toggle("ims-m-fold"); });
      });
    };
    if(detail){
      new MutationObserver(()=>{ fold(); if(mq.matches && wrap && wrap.contains(detail) && realContent(detail) && !root.classList.contains("ims-m-det")) setDet(true); })
        .observe(detail,{childList:true,subtree:true});
      fold();
    }
    /* 간단 목록이 있는 화면 — 폰에서는 넓은 목록(showWide)을 건너뛰고 간단 목록으로. 화면의 showWide 는 전역 함수 선언이라
       window.showWide 를 갈아 끼우면 화면 안의 부름(시작 · ‹ All … 단추 · data-act="wide")도 이것을 탄다. 원래 것을 먼저 돌려 상태(curId · syncCtl)를 맞춘 뒤 바꾼다. */
    const wideEl=document.getElementById("wide"), wrapBox=document.getElementById("wrapBox");
    if(wideEl && wrapBox && typeof window.showWide==="function" && typeof window.loadList==="function" && !window.showWide._imsM){
      const orig=window.showWide;
      const goNarrow=()=>{ wideEl.hidden=true; wrapBox.hidden=false; setDet(false); try{ window.loadList(); }catch(e){} };
      const wrapped=function(){ const r=orig.apply(this, arguments); if(mq.matches) goNarrow(); return r; };
      wrapped._imsM=true; window.showWide=wrapped;
      if(mq.matches && !wideEl.hidden) goNarrow();
    }
    const onMq=()=>{ if(!mq.matches){ setDet(false); document.querySelectorAll("#detail .card.ims-m-fold").forEach(c=>c.classList.remove("ims-m-fold")); } };
    if(mq.addEventListener) mq.addEventListener("change", onMq); else if(mq.addListener) mq.addListener(onMq);
  }

  // 로그인 뒤 한 번 — 헤더 · WMS 탭 · ☰ · 높이 변수 (각각 try — 하나가 죽어도 화면 콜백은 돈다)
  function setupNav(){
    const vis=visibleItems();
    try{ setupHeader(vis); }catch(e){ console.warn("header failed", e); }
    try{ setupTabs(vis); }catch(e){ console.warn("tabs failed", e); }
    try{ setupNavMenu(vis); }catch(e){ console.warn("menu failed", e); }
    try{ setHeaderVars(); }catch(e){ console.warn("header vars failed", e); }
    try{ setupMobile(); }catch(e){ console.warn("mobile layout failed", e); }   // nav v18 · 판정 1138
    if(!window._imsHdrResize){ window._imsHdrResize=true; window.addEventListener("resize",()=>{ clearTimeout(hdrTimer); hdrTimer=setTimeout(()=>{ try{ setHeaderVars(); }catch(e){} },80); }); }
  }

  /* ---- 화면(탭) 세션 ID ----
     원본(WMS)에서 그대로 가져왔다. WMS 는 같은 사람의 다른 탭을 가르는 데 쓴다(규칙 28).
     ⬜ IMS 에는 아직 쓰는 곳이 없다 — 쓸 곳이 생길 때까지 그대로 둔다.
     sessionStorage 라 하드 리로드에 유지되고 탭마다 다르며 탭을 닫으면 사라진다. */
  let memSid=null;
  function newSid(){ return (window.crypto&&crypto.randomUUID) ? crypto.randomUUID() : (Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)); }
  function sessionId(){
    const K="ims_session_id";
    try{
      let v=sessionStorage.getItem(K);
      if(!v){ v=newSid(); sessionStorage.setItem(K,v); }
      return v;
    }catch(e){
      if(!memSid) memSid=newSid();
      return memSid;
    }
  }

  const imsAuth={
    async start(options, cb){
      if(typeof options==="function"){ cb=options; options={}; }
      opts=options||{}; onReady=(a,b)=>{ try{setupNav();}catch(e){} cb(a,b); };
      if(!cfg.SUPABASE_ANON_KEY || cfg.SUPABASE_ANON_KEY.includes("PASTE_")){
        injectStyles(); showLogin(""); loginErr("Setup needed: add the anon key to ims-config.js.");
        return;
      }
      sb=supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
      window.sb=sb;
      sb.auth.onAuthStateChange((event)=>{ if(event==="PASSWORD_RECOVERY"){ recovery=true; showChangePw(); } });
      const {data:{session}}=await sb.auth.getSession();
      if(session){
        const ok=await resolveIdentity();
        if(ok){ hideLogin(); attachAccountControls(); onReady(sb, me); return; }
      }
      showLogin("");
    },
    async signOut(){ if(sb){ await sb.auth.signOut(); } location.reload(); },
    changePassword(){ showChangePw(); },
    sessionId,          // 이 화면(탭)의 세션 UUID — 위 주석(상태 vs 정체)
    get me(){ return me; },
    get sb(){ return sb; },
    // ⭐ 권한 — ims_access() 의 결과(로그인 뒤 한 번). 화면이 「쓸 수 있나 · 읽기 전용인가 · 창고 경계」를 여기서 묻는다.
    //    access.screens.purchasing === 'read' → 읽기 전용(입력칸 잠금은 화면 몫 · 다음 차수) · access.warehouses === null → 창고 전부
    get access(){ return access; },
    canView(screen){ return !!(access&&access.screens&&access.screens[screen]); },
    canWrite(screen){ return !!(access&&access.screens&&access.screens[screen]==="write"); },
    // ⭐ 문(index.html) 도우미 (2026-09-30 lay-1 · 판정 163)
    //    firstScreen() — 로그인 뒤 그 사람의 첫 모드 첫 화면 주소(IMS → dashboard.html · WMS 만 → 첫 보이는 WMS 화면(매니저 이상 Split & Waves · 창고 직원 Picking · 판정 173) · POS 만 → pos.html · 없으면 null) · 로그인 전(access 없음)엔 null
    //    inRecovery   — 비밀번호 재설정 링크로 돌아온 상태(주소의 type=recovery 또는 PASSWORD_RECOVERY 이벤트) · true 면 문은 보내지 말고 머문다 ·
    //                   새 비밀번호가 저장되면 false 가 되고 document 에 "ims:password-changed" 이벤트가 난다 — 문은 그때 firstScreen() 으로
    firstScreen,
    get inRecovery(){ return recovery; },
    get mode(){ return hereMode; },                       // 이 화면의 모드('ims'|'wms'|'pos') — 파일 이름으로 정했다
    visibleScreens(){ return visibleItems().map(it=>({name:it[0],href:it[1],key:it[2],mode:it[3],group:it[5]})); },   // 대시보드 등이 바로가기를 그릴 때
    build:IMS_AUTH_BUILD,
  };
  window.imsAuth=imsAuth;
})();
