# 2. Purchasing

<!-- sections 1-13 written (manual-2a · 2b) · sections follow the order of the work, not the order of the screens -->

<a id="purch-suppliers"></a>
## Find or add a supplier
<!-- screen: suppliers.html · BUILD 2026-11-21 · sup dep v1 -->
<!-- who: office -->

**What it is**
**Suppliers** (**Purchasing ▾** › **Suppliers**) holds every supplier: terms, addresses, contacts, discounts and purchase history.

**How to find a supplier**
1. Open **Suppliers** and type part of the name.
2. The filter **Purchasable** starts on **Yes** — the suppliers we buy from. Choose **All** to see the others.
3. Click a supplier. You see its terms, **Purchase history**, **Addresses**, **Contacts** and **Discounts**.

**↓ Export…** on the wide list downloads the suppliers that match the filters, with the columns you pick — see [↓ Export…](00-getting-started.md#start-search-filter).

**How to add a supplier**
1. Press **+ New supplier**.
2. Fill in **Name \*** and the terms you know: **Currency**, **Payment term**, **Tax rule**, **Account payable**, **Type**.
   The **Account payable** must be in the supplier's currency — the account list shows each account's currency (for example ` · USD`). When you change **Currency**, the account changes with it if there is only one account in that currency; otherwise pick one yourself. A mismatch is not saved.
3. Add the address and a contact.
4. Press **Create**.

**How to change a supplier**
1. Press **Edit** to change the name, terms or notes.
2. In **Addresses** or **Contacts**, press **+ Add**, **Edit**, **Make default** or **Remove** on a row.
3. **Purchasable** (**Yes**, **No** or **Not set**) says whether we still buy from this supplier. It saves as soon as you change it.

**Needs the master key**
- **Deactivate** / **Activate** turns a supplier off or on.
- **Discounts** — the supplier's standing discounts (**Seq**, **Name**, **Percent**). They apply to new purchase orders from this supplier.

**Good to know**
- **Purchase history** lists this supplier's orders, newest first. Press **Show … more** for older ones.
- Orders from before IMS are marked **Before IMS** and are read only. Orders from 2022 to 2024 are marked **Before IMS · older**: their amount is rounded to whole dollars (**≈**, approximate — do not use it as cost), **Received** shows the date they came in, and opening the order shows the quantities received. Orders from November 2025 to the switch to IMS have no received quantities.
- The wide list shows **A/P** (what we still owe on confirmed bills), **Overdue** (the part past its due date) and **Credit** (credit notes and overpaid bills — what the supplier owes us). **Sort** puts **A/P — largest first** or **Overdue — latest first** on top.
- The **Payables** card on a supplier shows the same per currency, and the bills past their due date. Click a bill to open it.
- The **Supplier deposits** card shows money paid to the supplier before the bill came — kept apart from **A/P** (see [Supplier deposits](#purch-deposits)).
- "Only bills entered in IMS. Payables from before the switch-over are in QuickBooks." — a supplier with 0 may still be owed money from before IMS. Check QuickBooks.
- People without the purchasing or master key see only active suppliers we buy from.

<a id="purch-reorder"></a>
## Decide what to order (Reorder Planner)
<!-- screen: purchasing.html · BUILD 2026-11-16 · pur v5 -->
<!-- who: office -->

**What it is**
**Reorder Planner** (**Purchasing ▾** › **Reorder Planner**) works out how much of each product to order from a supplier, from sales, stock, stock on order and backorders. It then makes a draft PO for you.
Most of its words are in Korean. This manual gives the screen word and its meaning, for example **발주 추천** (Order suggestions).

**Where the numbers come from**
Everything comes from IMS — there is nothing to connect and no Google sign-in. Sales history in IMS goes back to February 2022 (the older systems' sales, then IMS invoices), so the daily sales, last year's season and the last sale date use the full history.

**How**
1. Choose the branch at the top: **TOR**, **EDM** or **합산** (both together).
2. On the left, search the supplier in **Supplier 검색...** (Search supplier) and pick it.
3. Check the supplier's settings on the left: **Lead Time**, **발주주기** (order cycle) and **목표 재고** (target stock, in days). IMS keeps them for the next time.
4. On the **발주 추천** (Order suggestions) tab, each product shows **일판매량** (daily sales), **재고일수** (days of stock), **Available** and **추천발주** (suggested quantity).
5. Tap a suggested quantity to copy it into **실발주량** (order quantity), or type your own. Press **전체 추천 적용** (Apply all suggestions) to copy every suggestion at once.
6. Press **→ IMS 발주 초안** (Create IMS draft PO). It asks "…개 SKU를 IMS 발주 초안(draft PO)으로 만들까요?" (make a draft PO with these SKUs?). Press OK.
7. The draft PO is made, for example PO-99001. Open it to check it (see [Start a PO](#purch-new-po)).

**What goes into the draft**
- Only products with an order quantity above 0. Clear a quantity to 0 to leave a product out.
- Only what the current filter and search show.
- Price: the fixed price for this supplier, otherwise the latest price, otherwise 0 (with a warning).
- Warehouse: **TOR** → Toronto · **EDM** → Edmonton · **합산** → Toronto.

**The other tabs**
- **데드 스톡** (Dead stock) — how long each product has gone without a sale. The status buttons:
  - **Dead** — no sale for over 365 days, or **never sold and registered more than 90 days ago**. For a product that never sold, **마지막판매일** (last sale) says **판매 없음** (no sales) and **무판매 일수** (days without a sale) counts from the day the product was registered.
  - **Slow** — last sale 90 to 365 days ago. **Active** — sold in the last 90 days.
  - **New** — never sold yet and registered in the last 90 days. The registration date is the date the product was first registered, or the day it was made in IMS.
- **Forecast** — expected sales for the next 30, 60 or 90 days.
- **📊 Supplier 분석** (Supplier analysis) — one supplier's orders, receipts, sales, backorders and lost demand, by year, month and product. Pick the period (**전체 기간** = all, or the last 3 years down to 3 months). The line under the title explains gaps:
  - "≈ 2022 ~ 2024 금액은 옛 시스템의 반올림 값" — order amounts from 2022 to 2024 are rounded to whole dollars. They are marked **≈**. Do not use them as cost.
  - "Core PO …건은 받은 수량 대신 주문 수량 기준" — for orders from November 2025 to the switch to IMS, the quantity received was not recorded, so the ordered quantity is counted as received.
  - "… 발주 이력 없음" — there is no order history for that stretch (November 2024 to October 2025).
  - "미충족 수요는 … 만" — lost demand (backorders that were cancelled) is only known for those dates.
  - **평균 리드타임** (average lead time) counts only orders received in IMS.
- **📦 입고 검증** (Receiving check) — order lines where what came in differs from what was ordered: received but not ordered, more than ordered, or less than ordered. Pick **전체 기간** (all) or the last 30, 60, 90 or 180 days; **↺** reloads. Orders from November 2025 to the switch to IMS have no received quantities and are left out — the status line says "…개 PO(…)는 받은 수량 기록이 없어 빠짐".
- **보정 Override** (adjustments) on the left — type your own **계절보정** (season) or **트렌드** (trend) for the supplier. Empty uses the automatic value. **Override 초기화** (Reset overrides) clears them.

**Good to know**
- A draft has no effect on stock or accounts — the question window says "초안이라 재고 · 회계에 영향 없음". You confirm it on **Purchase Orders**.
- **↓ CSV** downloads the order list or all products, for one supplier or all.
- Sales and orders under old product codes that are not in IMS are not counted. **🔗 SKU 연결** (SKU links) joins an old code to its new code when both are in IMS.
- Needs the master key: changing a product's fixed supplier price (💲).

<!-- SCREENSHOT: purch-reorder-1 · Order suggestions tab with a supplier picked, 추천발주 and 실발주량 columns, and the → IMS 발주 초안 button -->

<a id="purch-new-po"></a>
## Start a PO
<!-- screen: po.html · BUILD 2026-11-24 · po amt v1b -->
<!-- who: office -->

**What it is**
A purchase order (PO) is what we order from one supplier. It starts as a **Draft**.

**How**
1. Open **Purchasing ▾** › **Purchase Orders** and press **+ New purchase order**. (A draft from the Reorder Planner is already here.)
2. "New purchase order — pick a supplier": search and click the supplier. Tick **Show all (including not-purchasable)** to see the others.
3. The draft opens with its number, for example PO-99001. If IMS warns "no ship-to warehouse — pick one", set **Ship to**.
4. Add lines:
   - **Add a line** — search by "SKU · supplier SKU · product name" (only this supplier's products), type the quantity, press **Check**, then **Add lines**.
   - **Paste lines** — one per row: SKU, quantity, price (optional). "Tab, comma or two spaces — any of them works." "A price you give is the unit price before the PO discount." Press **Check**, then **Add lines**.
   - A pasted line without a price gets the usual price (fixed, then latest). Without the `cost` key it gets 0 instead: "Without a price, a line gets 0 — fill the price in by hand (supplier costs need the cost permission)." The check shows such a line as "no link — price 0" when the product has no row for this supplier.
5. Check the top: **Order date**, **Required by**, **Payment term**, **Ship to**, **Currency**, **Tax rule** and **Note** (internal).
6. **More ▾** › **Add a discount** adds a discount for the whole PO: **Name**, **Kind** and the value. **Kind** is **Percent** or **Fixed amount**.
   - **Percent** — "It applies to every goods line at once. Percent rows multiply with each other — 17% and 1% together come to 17.83%, not 18%."
   - **Fixed amount** — "The amount comes off once, after any percent rows, and stays the same whatever arrives. Enter the figure printed by the supplier — in this document's currency." Type it to the cent (two decimals at most).

**Good to know**
- Each line shows **Supplier SKU**, **Qty**, **Unit price**, **Amount**, **Received** and **Remaining**. **✕** removes a line.
- Several discounts are not added together: the percent rows multiply, then a fixed amount comes off once.
- If the discounts come to more than the goods, IMS saves them but says "The discounts now add up to more than the goods on this document. It was saved — check the amount."
- A person with purchasing at **read** can look at POs but cannot save anything.

**Watch out**
- A draft can be deleted (**More ▾** › **Delete**, under the line). "The number … is not given to another order — it stays empty."

Purchasing screens have no **Print ▾** — the rest is in **More ▾** (see [Lists and details](00-getting-started.md#start-list-detail)).

<a id="purch-confirm"></a>
## Confirm a PO and send it
<!-- screen: po.html · BUILD 2026-11-24 · po amt v1b -->
<!-- who: office -->

**What it is**
**Confirm** means the lines and quantities to order are settled. It does not lock the PO and it does not send anything. You can still change lines after confirming — for example after a call with the supplier.

**How**
1. On a draft, press **Confirm** and OK. The status becomes **Ordered** — "Confirmed — waiting for the supplier to send".
2. Press **More ▾** › **↓ PO CSV**. A spreadsheet downloads with the PO, supplier, order date, required date, currency and payment term, then each line: **Line**, **SKU**, **Supplier SKU**, **Barcode**, **Product**, **Qty**, **Unit price**, **Amount**, and the discounts and totals.
3. Attach the file to an email to the supplier and send it. IMS does not send the email.

**Good to know**
- **↓ PO CSV** is in **More ▾** once the PO is confirmed (not on a draft or a cancelled PO).
- On a confirmed PO the buttons at the front are **Create an invoice**, **Receive** and **Pay** (while something is owed). Changing lines after confirming — **Add a line**, **Paste lines**, **Add a discount** — is in **More ▾**.
- The internal **Note** is not in the file.
- In Excel, SKUs and barcodes open as text, exactly as they are.

**Watch out**
- If you change lines after sending, download **More ▾** › **↓ PO CSV** again and send the new file.

<!-- SCREENSHOT: purch-confirm-1 · a confirmed PO with the Ordered status and the ↓ PO CSV button -->

<a id="purch-invoice"></a>
## Record the supplier's invoice
<!-- screen: invoices.html · BUILD 2026-12-09 · inv rnd v1 · dk1 ; po.html · BUILD 2026-11-24 · po amt v1b -->
<!-- who: accounting, office -->

**What it is**
When the supplier's invoice arrives, you enter it against the PO. Confirming it puts the amount owed in the books — and **lets the warehouse receive the goods**.

**How**
1. Open the PO and press **Create an invoice** (at the front on a confirmed PO, in **More ▾** on a draft).
2. Type the **Number** "as printed on the document" (for example 99001), the **Document date**, the **Due date** and the **Printed total** (needed before you can confirm — leave it blank only until you have the document). The **Due date** comes from the payment term (document date + the term's days). Change it only when the invoice gives another date — IMS keeps the date you type.
3. For each line, **On this invoice** starts with what is **Left to bill**. Change it to what the invoice bills. Press **Check**, then **Create**.
4. The invoice opens on **Purchase Invoices & Credits** as a draft. **Add a line** and **Add lines from a PO** are at the front. **More ▾** › **Add a discount** adds a **Percent** or **Fixed amount** discount, as on a PO (see [Start a PO](#purch-new-po)).
5. Press **Confirm** and OK.

**What Confirm does**
"It is then taken into the books: the amount owed appears and the discount reaches cost. Lines can no longer be edited."
It also releases the order to the warehouse. Anything not billed moves to a new order with the next letter, which waits for its own invoice.
- Example: PO-99001 ordered 100. The invoice bills 60. PO-99001 keeps the 60 and the warehouse can receive them. PO-99001a takes the 40 and waits for the next invoice.
- When everything is billed: "The whole order is billed — nothing was split off. The warehouse can receive it now."

**Printed total and rounding**
The invoice is confirmed only when the **Printed total** is filled in and matches our calculation. Without it: "a document cannot be confirmed without it."
When they differ by a few cents — usually the supplier rounded the tax differently:
1. On the draft, press **Add rounding line…**. "For a few cents the supplier rounded differently (usually the tax)."
2. **Tax rounding** starts at the difference (for example +0.01), and **Reason** is filled in (for example "Supplier tax 1,352.24 vs calc 1,352.23"). Use **Amount rounding** instead when the few cents are not tax.
3. Check that it says "matches the printed total", then press **Save**.
4. Press **Confirm**.
- If you press **Confirm** first, IMS shows the difference and offers to open the rounding window.
- Each amount is at most the rounding limit (±0.05 unless changed — see [QuickBooks matching — Supplier invoice lines](07-settings.md#set-qbo-supplier-lines)). A bigger difference: "That is more than rounding … check the lines, the discounts and the printed total." Fix the lines or the printed total.
- **Edit rounding…** changes it and **Remove rounding** takes it off — on a draft only.
- The list shows a "rounding" tag. The filter **Has a rounding line** finds them. **Rounding summary…** lists rounding by month "for the month-end HST tie-out".
- Do not record a few cents of rounding as a charge — use the rounding line.

**Fixed-amount discounts from the PO**
- **Create an invoice** copies the PO's fixed amount as it is, together with the percent rows.
- It is copied once. If another invoice of the same PO (draft or confirmed) already has it, it is left out — "the amount discount was not copied — it is already on invoice … of this PO".
- **Add lines from a PO** does not copy discounts. When that PO has a fixed amount, IMS says "this PO has an amount discount that was not copied — add it here by hand if the supplier printed it on this invoice".
- When **Confirm** splits the rest off to a new order, that order gets the percent discounts only: "The amount discount stays on the original order — the split-off order got the percent discounts only … If the supplier will take it off a later delivery, move it there by hand."

**Good to know**
- **More ▾** › **Reopen** (under the line) takes a confirmed invoice back to draft. "Quantities that confirming split off go back onto their original order."
- When the payment term has an early-pay discount, a chip next to the due date shows it while it is open, for example "Pay by 2026-11-19 → save 142.71 · 10 days left". It turns orange at 3 days or less. The due date is separate: it is when the full amount is owed.
- Confirm warns, but does not stop you, when "There is no due date and the payment term gives none — QuickBooks will use the document date as the due date." or "The due date differs from the payment term (document date + the term's net days). Check it is the date the money is owed — not the early-pay discount date."
- **More ▾** › **Cancel invoice…** (under the line) cancels the invoice — it is not a way out of the screen. To leave, use the list. To change a confirmed invoice: **Reopen**, change it, **Confirm** again.
- Once the warehouse has received against the invoice, **Reopen** and **Cancel invoice…** are grey: "The warehouse has received against this invoice — correct it with a credit note" (see [Supplier credits](#purch-credits)).
- On a confirmed invoice the buttons at the front are **Pay** (blue, while something is owed) and **Apply deposit…** (when the supplier has a deposit left — see [Supplier deposits](#purch-deposits)). **More ▾** holds **Create a credit note**, **Mark settled outside IMS…**, **Change due date…** and **Edit invoice details…**; under the line are **Reopen** and **Cancel invoice…**.
- A line can be marked **billed here but settled elsewhere** — for example freight on the invoice that is paid separately.
- **Tax by rule** — the invoice lines have no Tax column. Tax is worked out once per tax rule on that rule's subtotal after the discount, the way supplier invoices print it, and shown in one line under the header.
- When the invoice goes to QuickBooks as a Bill, charge and other lines go to the accounts set in [QuickBooks matching — Supplier invoice lines](07-settings.md#set-qbo-supplier-lines), and lines settled elsewhere (not payable) are left out.
- The warehouse side: [Receive a PO or a transfer](04-wms.md#wms-receiving).
- **Qty diff** on a line: a difference settled at receiving shows grey — "settled at receiving (RCV-…, reason)" — and needs no credit. Only what is still open shows red; a short that should be credited shows "… credit due".

**Change the due date of a confirmed invoice or charge**
For when the supplier gives more time, or the due date is wrong. You need purchasing (write) — the QuickBooks key is not needed.
1. Open the confirmed invoice or charge and press **More ▾** › **Change due date…**.
2. Pick the **New due date** and type **Why** (required — for example "supplier extended the terms by email").
3. Press **Change due date**.
- "Only the due date changes — amounts, lines and tax stay as they are."
- "If this document is already in QuickBooks, a job to change the bill's due date there is queued (Sales → QuickBooks → Send)." It is the row **Bill due date** on **Integrations ▾** › **QuickBooks** (see [QuickBooks](01-sales.md#sales-quickbooks)).
- **Earlier changes** in the window lists the last 10 changes — date, old → new, who and why.
- If someone changed the due date while the window was open, IMS refuses. Open the document again and repeat.
- A credit note, a draft or a cancelled document has no **Change due date…**. On a draft, change the **Due date** as usual.
- **Change due date…** changes only the due date. **Edit invoice details…** (below) also changes the number, document date and note, is for invoices only, and needs the QuickBooks key as well.

**Edit the details of a confirmed invoice**
For a confirmed supplier invoice whose number or date was typed wrong — for example the number we typed at receiving, before the supplier's real invoice arrived.
1. Open the invoice and press **More ▾** › **Edit invoice details…**. You need both purchasing and QuickBooks edit access.
2. Change the **Invoice number**, **Document date**, **Due date** or **Note**. Leave **Due date** empty to work it out from the payment term.
3. Type **Why** (required) and press **Check**. Read what will change, then **Save**.
- "Only the number, document date, due date and note change — amounts, lines, exchange rate and cost stay as they are."
- "The number and date can be changed only until the bill goes to QuickBooks; after that only the due date and note." A due date changed after the bill went to QuickBooks waits as a **Bill due date** row to **Send** on the QuickBooks screen.
- **Earlier changes** under the form lists the last 10 changes — who, when and why.
- Credit notes, charges and drafts do not have this window — a draft is edited as usual.

<!-- SCREENSHOT: purch-invoice-1 · the message after Confirm: PO-99001 keeps what is billed, the rest moved to PO-99001a -->

<a id="purch-documents"></a>
## Upload the supplier's documents
<!-- screen: po.html · BUILD 2026-11-24 · po amt v1b ; charges.html · BUILD 2026-11-23 · chg due v1 ; ims-podocs.js · BUILD 2026-10-24 · podocs v1 -->
<!-- who: office, accounting -->

**What it is**
At the bottom of a PO and of a charge there is a **Documents** section. Keep the supplier's papers there: invoice, BOL, certificate of origin, packing list, B3 / CAD.

**How**
1. Press **Upload a document**.
2. Choose the **Kind**: **Invoice**, **BOL**, **Certificate of Origin**, **Packing list**, **B3 / CAD** or **Other** ("Other needs a short description"). On a PO, **Invoice** also shows **Supplier invoice** — pick which of the PO's supplier invoices it is, or leave it **— not linked —**.
3. Type the **Document date** and **Document number** if there is one. "The date and number go into the file name in Drive."
4. Choose the file — "PDF, JPEG or PNG · up to 10 MB" — and press **Upload**.

**Good to know**
- Each document shows **Waiting to go to Drive**, **In Drive** or **Drive failed**.
- **Remove** hides a document: "It is hidden here and renamed REMOVED_ in Drive. Nothing is deleted."
- Documents go to the company Google Drive only after an admin switches it on in **Settings**, and only from the start date set there (see [Google Drive](07-settings.md#set-drive)).

<!-- SCREENSHOT: purch-documents-1 · the Documents section on a PO with one document In Drive -->

<a id="purch-charges"></a>
## Freight, duty and other charges
<!-- screen: charges.html · BUILD 2026-12-07 · chg tf v1a · dk1 -->
<!-- who: accounting, office -->

**What it is**
A charge is a bill from someone other than the supplier — freight, duty, brokerage. One container can hold goods for several POs, so one charge is shared across several POs. The charge's amount before tax goes onto the cost of those goods. A freight bill for a transfer between our warehouses is a charge too — it goes onto the cost of the stock that transfer carried (see **A charge on transfers** below).

**How**
1. On a PO press **More ▾** › **Add a charge**, or on **Purchasing ▾** › **Charges** press **New charge**.
2. Fill in **Kind** (**Freight**, **Duty**, **Brokerage**, **Other**), **Billed by**, **Number**, **Charge date**, **Due date**, **Currency**, **Before tax**, **Tax** and **Tax rule**.
3. **Add a purchase order** for every PO the charge covers. Type each PO's share, or press **Spread by amount** to divide the whole total in proportion to the orders.
4. For a charge in another currency, type the exchange rate (CAD per …).
5. Press **Confirm** and OK. "The split is then settled and will be laid down on cost. Amounts and allocations can no longer be edited."

**A charge on transfers — needs the transfer key**
1. Open a charge that has nothing on it yet. Next to **Add a purchase order** there is **Add a transfer** (only with the transfer key). "Nothing is on this charge yet. Press Add a purchase order or Add a transfer first."
2. Press **Add a transfer**. Type the transfer number exactly as it is (for example TRF-00012) and the amount before tax (blank = 0), then press **Add**.
3. Add more transfers the same way. Type each transfer's amount in its row — there is no **Spread by amount** on a charge on transfers.
4. Press **Confirm** and OK. "It is put onto the cost of the stock that arrived. Once it is on stock cost it cannot be reopened — you would enter an offsetting charge instead."
- The cost goes onto the stock when the receiving warehouse completes the arrival. You can confirm before that — "it is added to the cost of the stock automatically the moment the receiving warehouse completes the arrival."
- One charge is on purchase orders or on transfers, never both. Once a transfer is on it, **Add a purchase order** is gone; once a PO is on it, **Add a transfer** is gone.
- The table is called **Transfers**. Each number opens the Transfers screen. **Order value** and **Other charges** show "—". The note can be read but not changed here.
- There is no **Cancel** or **Restore** — the same rule as on the Transfers screen. "It has no Cancel — delete it while it is a draft, or reopen it." A wrong draft: **More ▾** › **Delete**. A wrong confirmed charge: **Reopen** — "This works only while nothing of it is on stock cost yet and nothing is paid." After that, enter an offsetting charge.
- Without the transfer key you can see the charge but not change it — "Changing it needs the transfer permission."
- **Pay**, **Apply deposit…**, **Mark settled outside IMS…** and **Change due date…** work the same as on any charge.
- On the list, the **Orders** column shows the transfer's TRF number. Searching the list by TRF number does not work yet — search by the charge number or the supplier.
- The same kind of charge can also be made from the transfer: **More ▾** › **Add freight charge** (see [Transfers between warehouses](03-inventory.md#stock-transfers)).

**Good to know**
- "Allocated and Not allocated are before tax — only the amount before tax goes onto the cost of the goods; the tax is owed to the biller but comes back as a tax credit."
- The filter **Not fully allocated** finds charges still to split.
- A share is fixed when you write it. If a PO changes later, its share does not move by itself.
- For one CBSA bill choose **Kind** **Duty**. The amounts then read **Duty (before tax)** — the duty — and **GST on import** — the GST exactly as the bill shows it.
- A CBSA bill with GST only: **Duty (before tax)** 0 and the GST as on the bill. "Duty (before tax) is required — type 0 if the bill has no duty."
- On a draft, IMS notes in amber what is still to do: "No order or transfer is on this charge yet — press Add a purchase order or Add a transfer" or "Part of the amount before tax is not split onto a purchase order or transfer yet".
- On a confirmed charge the buttons at the front are **Pay** and **Apply deposit…**. **More ▾** holds **Mark settled outside IMS…** and **Change due date…** (see [Change the due date](#purch-invoice)); under the line are **Reopen** and **Cancel** (a charge on transfers has **Reopen** only).
- **Kind** can be changed on a draft charge only — pick it in the detail. Otherwise IMS says "Kind can only be changed on a draft charge — Reopen it, change Kind, then confirm again", "This charge is cancelled — Restore it first, then change Kind", or, once its cost is on stock, "Kind cannot be changed; to correct it, enter an offsetting charge".

**Watch out**
- **Confirm** stays grey until the shares add up to the charge — "The split has to add up to the total first".
- Confirm needs at least one purchase order or transfer — even a duty bill of 0 must be added to the PO it belongs to.
- **Spread by amount** overwrites every share, "including ones you typed".

<!-- SCREENSHOT: purch-charges-1 · a charge spread over two POs with the Not allocated amount at 0 -->

<a id="purch-receipts"></a>
## Receipts in the office
<!-- screen: receiving.html · BUILD 2026-11-26 · rcv subst v1 -->
<!-- who: office -->

**What it is**
**Purchase Receipts** is the office's view of what arrived. The warehouse counts and puts away (see [Receive a PO or a transfer](04-wms.md#wms-receiving) and [Put away](04-wms.md#wms-putaway)). The office posts the stock and settles the differences. It needs the receiving key.

**Post now — stock that cannot wait**
1. On a draft receipt press **Post now…**. "Put what is already counted and in a bin into stock now — the rest is counted later."
2. Only rows with a bin can be posted. Press **Check**, then **Post to stock**.
- A posted row "can no longer be moved or changed here; fix a mistake with a stock adjustment" (see [Stock adjustments](03-inventory.md#stock-adjustments)).

**Confirm the receipt**
1. When the warehouse has finished, press **Confirm**.
2. The window says how much is received, how much is already in stock, which lines are short or over, and whether the PO stays open. "This cannot be undone." Press OK.

**Settle the differences**
- **Short** — press **Settle** and choose why:
  - **Split shipment** — the rest is still coming on this PO (it stays open)
  - **Supplier was out of stock** — the rest is not coming
  - **Lost or damaged in transit** — not coming, claim a credit
  - **We counted it wrong** — nothing more to receive (no credit)
  - **Substituted** — the supplier sent something else instead (no credit) — say what in the note
  - **Something else** — not coming, say what in the note
- **Substituted** and **We counted it wrong** mean no credit is expected: the invoice's **Qty diff** shows them as settled, and **Create a credit note** leaves them out. If a credit note with **Not received** already exists on that line, IMS refuses — cancel that credit first, or choose a reason that expects a credit.
- **More than the invoice, or not on the PO** — the goods are already on a shelf. Press **Decide**: **Accepted — free, into stock at no cost** or **Accepted — billed, into stock at the invoice price**. A return to the supplier is separate work.

**Good to know**
- **Split** moves part of a row to a second bin. The total does not change.
- **Reopen** opens a settled short line again. A difference whose goods went into stock (more than ordered, or an accepted extra) cannot be reopened — it shows "in stock — cannot be reopened".
- **Delete** removes a draft receipt and what was counted on it. "The purchase order is untouched."

<!-- SCREENSHOT: purch-receipts-1 · a receipt with a short line and the Settle choices -->

<a id="purch-credits"></a>
## Supplier credits
<!-- screen: invoices.html · BUILD 2026-12-09 · inv rnd v1 · dk1 -->
<!-- who: accounting, office -->

**What it is**
A supplier credit note lowers what we owe — for goods that did not come or a price that was wrong.

**How**
1. Open the supplier's invoice and press **More ▾** › **Create a credit note**. The window shows a preview at once — nothing is saved yet. "Lines start at what is still owed as not received."
2. Lines settled at receiving with no credit, still coming, not received yet, or already credited are listed grey with the reason, and left out.
3. If nothing is left, it says so in large letters: **Nothing to credit — settled at receiving** or **Nothing to credit yet**. Close the window — or, for a price difference, create the draft and add the line yourself.
4. Set the **Credit date** and the **Printed total** — "needed before the credit note can be confirmed". The **Number** is "assigned when created". Press **Create draft**.
5. On the new draft, check each line and choose the reason: **Not received** or **Price difference**. **Add a line** adds one by hand.
6. Press **Confirm**.
- When the supplier sends their own credit note, type its number in **Supplier ref**.

**Good to know**
- A few cents of difference on a credit note: **Add rounding line…**, as on an invoice (see [Record the supplier's invoice](#purch-invoice)).
- A confirmed credit can change the cost of the stock. IMS says how much ("Stock cost changed on … lines"), and what waits for the goods to arrive.
- A credit note cannot be deleted. Cancel it instead (see [Cancel, restore or delete](#purch-undo)).
- The filter **Credit due only** shows credits not used up yet.
- A credit note takes **Percent** discounts only — **Fixed amount** is not offered.
- Another draft credit on the same invoice is not taken into account — a second **Create draft** starts with the same lines. Open the draft you already have instead. Only one of them can be confirmed.
- A **Price difference** credit is allowed on a line settled at receiving.
- A cancelled credit keeps its number; the next one gets "-2".
- On the invoice list, **Balance** counts a credit as applied only once it is confirmed ("on confirm" for a draft).

<a id="purch-payments"></a>
## Pay suppliers
<!-- screen: payments.html · BUILD 2026-11-09 · pay rate v1 ; invoices.html · BUILD 2026-11-26 · inv cred v2a ; charges.html · BUILD 2026-11-23 · chg due v1 -->
<!-- who: accounting -->

**What it is**
**Supplier Payments** records money that left the bank for supplier invoices and charges. One payment can settle several documents in one currency. It needs the purchasing key (write).

**How**
1. Press **To pay** (or **Pay** on a PO, invoice or charge).
2. Set **Paying on**. "Click the invoices and charges this payment settles. A green discount is earned when paid on the date above."
3. Click each document. The first one sets the currency — documents in other currencies turn grey.
4. Check each line's amount and discount. **Paid** is the lines minus the discounts unless you type it.
5. Press **Pay selected**. "Which account did the money leave from?" — choose the **From account** and type the **Reference** (wire ref, cheque number, card).
6. If IMS warns before paying — for example "an early-pay discount was available but not taken" — read it and press OK to pay anyway.
7. For a USD payment, **To pay** also shows **Exchange rate** — "CAD per 1 USD — MTFX rate of the day the money was bought". If you leave it empty IMS asks once; you can type it later on the payment's detail (**Exchange rate**, CAD per 1 USD). Until it is there the payment shows "needed before this payment can go to QuickBooks".

**Discounts**
- **Adjust discount** changes the discount on one document of a payment.
- **Settle with discount** "takes what is still owed as discount, when the supplier let it go".
- A payment with an early-pay discount goes to QuickBooks in one **Send**: the discount as a supplier credit first, then the payment (see [QuickBooks](01-sales.md#sales-quickbooks)).

**Watch out**
- A payment has no cancelled state. **Delete** is "the only way to undo one" — "everything it settled goes back to being owed".
- **✕** on a line takes that document off the payment: "What it was owed goes back to being owed."
- One payment pays one supplier. Documents of two suppliers need two payments.
- A payment already sent to QuickBooks is voided there when you delete it or change its date, account, amount, rate, reference or documents — IMS then sends it again (see [QuickBooks](01-sales.md#sales-quickbooks)).

**Settled outside IMS**
Some of a supplier invoice or charge may already be settled in QuickBooks by hand — for example from a deposit, with a journal entry. Record that amount here so the balance in IMS is right. It is not a payment in IMS, and "Nothing is sent to QuickBooks." A deposit recorded in IMS is used with **Apply deposit** instead — see [Supplier deposits](#purch-deposits).
- Who: only someone with the QuickBooks key (write) can add or void a record — "Only someone with the QuickBooks key can add or void these." Everyone who can open the document sees the records.
- When: the invoice or charge is confirmed and has a balance. A credit note cannot be marked.
1. Open the invoice or charge and press **More ▾** › **Mark settled outside IMS…**. "Balance now … Up to that amount can be marked."
2. Fill **Amount**, **Settled date** (not in the future), **QuickBooks JE #** and **Note** (what it settles, for example the deposit) — all are required.
3. Press **Check**. IMS shows the balance before and after. If "This JE # is already on another record of this document — check it is not entered twice." appears, make sure it is not a double entry (it is not blocked — one entry may be split).
4. Press **Save**. The amount shows as **Settled outside** on the document and under **Settled outside IMS** in a list of records. The lists show it in the **Outside** column. Pay the rest in IMS as usual.
- **Void…** on a record: say **Why** (required) → **Check** → **Void**. "The amount goes back onto the balance. The record stays on the list, marked voided. Nothing is sent to QuickBooks — undo the journal entry there yourself if it was wrong."
- While a record (not voided) is on a document, the document cannot be reopened or cancelled. A document with any record, even a voided one, cannot be deleted.

<!-- SCREENSHOT: purch-payments-1 · To pay with two invoices picked and a green discount -->

<a id="purch-deposits"></a>
## Supplier deposits
<!-- screen: suppliers.html · BUILD 2026-11-21 · sup dep v1 ; invoices.html · BUILD 2026-11-26 · inv cred v2a ; charges.html · BUILD 2026-11-23 · chg due v1 ; qbo-send.html · BUILD 2026-11-23 · qs due v1a -->
<!-- who: accounting -->

**What it is**
A supplier deposit is money paid to a supplier before their bill comes — for example 30 % up front by wire. IMS keeps it apart from what we owe (**A/P**) until the bill arrives. Then you apply it to that bill, and it comes off the bill's balance. Each deposit gets a number like `DEP-00001`.
- Who: only someone with the QuickBooks key (write) can record, link, apply or void a deposit — "Only someone with the QuickBooks key can record or change deposits." Everyone with the purchasing key can see them.

**When you send the money — record the deposit**
1. Open the supplier (**Purchasing ▾** › **Suppliers**). The **Supplier deposits** card shows, per currency, **Open deposits**, **Unapplied** ("Paid in advance, not yet used on a bill") and **Book value** (what it stands at in QuickBooks Supplier Deposits — the amount × the rate on the day it was paid). Under it is the list: **No.**, **Paid on**, **Amount**, **Applied**, **Left**, **From**, **PO**, **QuickBooks**, **By**.
2. Press **+ Record deposit**.
3. Fill in:
   - **Paid on** — the day the money left (not in the future).
   - **Amount** — what the supplier **received**, in the supplier's currency. "the wire fee goes to Bank Charges on its own" — do not add it here.
   - **Exchange rate** (only for a supplier that is not in CAD) — CAD per 1 of the supplier's currency on that day (for example the MTFX rate).
   - **QuickBooks** — **IMS sends it to QuickBooks (Expense to Supplier Deposits)**, or **Already in QuickBooks — do not send** with its **QuickBooks ref** (required). See the table below.
   - **Paid from** — the bank or card account the money left. Only accounts in the supplier's currency are listed.
   - **Wire reference**, **PO (optional)** and **Note** (for example "30 % advance for PI #…").
4. Press **Check**. IMS shows the amount (and the CAD value for a foreign currency). It warns when "A deposit with the same supplier, date and amount is already recorded — check it is not entered twice." or when there is "No wire reference".
5. Press **Save**. "After Save, send it from Integrations › QuickBooks (Supplier deposits), then match the bank-feed line in QuickBooks."

**No PO yet — Link PO**
The PO is "A marker only — it does not move money." Leave it empty when the PO does not exist yet. Later press **Link PO** (or **Change PO**) on the deposit's row, pick the PO and press **Save**.

**When the bill comes — Apply deposit**
1. Record and confirm the supplier's invoice or charge as usual (see [Record the supplier's invoice](#purch-invoice) and [Freight, duty and other charges](#purch-charges)).
2. On the invoice or charge, press **Apply deposit…**. It shows when the document is confirmed and still has a balance.
3. Pick the deposit (only this supplier's deposits with money left). **Amount** starts at the smaller of what is left on the deposit and the balance. Set **Applied on** (not before the deposit was paid, not in the future) and a **Note** if you want.
4. Press **Check**. IMS shows the balance before → after and what is left on the deposit before → after.
5. Press **Apply**. "IMS sends the offset to QuickBooks."
- The document shows **Deposits applied**, and the table **Supplier deposits applied** (**Applied on**, **Deposit**, **Amount**, **Note**, **By**). The lists of invoices and charges show it in the **Deposit** column.
- One deposit can be split over several bills, and one bill can take several deposits. Pay the rest in IMS as usual (see [Pay suppliers](#purch-payments)).
- In QuickBooks the deposit becomes a supplier credit against Supplier Deposits (number `DEP-00001-1`, `-2` …), used on the bill by a 0.00 bill payment. QuickBooks works out any exchange gain or loss by itself.

**Which to use**

| What happened | In IMS |
|---|---|
| We paid a deposit, and it is not in QuickBooks yet | **+ Record deposit** with **IMS sends it to QuickBooks** → send it → **Apply deposit…** when the bill comes |
| We paid a deposit, and it is already in QuickBooks (entered there before) | **+ Record deposit** with **Already in QuickBooks — do not send** and its **QuickBooks ref** → **Apply deposit…** when the bill comes (IMS still sends the offset) |
| The deposit was already offset against this bill in QuickBooks by a journal entry | Do not record or apply the deposit. Use **More ▾** › **Mark settled outside IMS…** with the JE # (see [Pay suppliers](#purch-payments)) — nothing is sent |

"If this deposit was already offset in QuickBooks by a journal entry, close here and use Settled outside IMS instead — otherwise it is offset twice."

**Bank feed (bookkeeper) — the order**
1. Save the deposit in IMS.
2. Send it from **Integrations ▾** › **QuickBooks** — kind **Supplier deposits**, row **Supplier deposit** (see [QuickBooks](01-sales.md#sales-quickbooks)).
3. In the QuickBooks bank feed, **Match** the bank line to that expense. Do not categorise the bank line first — that records the deposit twice.
- If the bank line was already added by hand, the send stops: "QuickBooks already shows an expense … that IMS did not send — nothing was written." Either delete that expense in QuickBooks and press **Retry**, or keep it — void this deposit in IMS and record it again with **Already in QuickBooks**.

**When something is wrong**
- **Void** on a deposit: say **Why** (required) → **Check** → **Void**. "Only a deposit that is not applied to any bill can be voided. The line stays, marked voided." If it was already sent, IMS voids the expense in QuickBooks too (a **Void supplier deposit** row to send).
- **Void…** on a row of **Supplier deposits applied**: say **Why** → **Check** → **Void**. "The amount goes back onto this balance and onto the deposit. The line stays, marked voided. IMS undoes the offset in QuickBooks too." Then a row **Delete deposit credit by hand** appears on the QuickBooks screen — see [QuickBooks](01-sales.md#sales-quickbooks).
- The amount, date, rate and account cannot be changed. Void the deposit and record it again. A voided deposit keeps its number; the number is not used again.
- A document with a deposit applied (not voided) cannot be reopened or cancelled. A document with any application, even a voided one, cannot be deleted.

**Good to know**
- Deposits are not part of **A/P** or **Overdue**. A supplier can show 0 owed and still have money waiting in deposits.
- A bill partly covered by a deposit and not paid in cash yet may still show as unpaid in the PO and calendar tags.

<a id="purch-exchange-rate"></a>
## Exchange rates on supplier invoices
<!-- screen: invoices.html · BUILD 2026-11-26 · inv cred v2a ; payments.html · BUILD 2026-11-09 · pay rate v1 -->
<!-- who: accounting -->

**What it is**
A USD invoice carries two rates that are not the same, and that is normal.
- **The invoice rate** sets the cost of the goods. The cost is fixed at the moment the warehouse receives against the invoice, using the rate on the invoice then. IMS does not fetch the day's rate by itself — **set the invoice rate before the goods are received**.
- **The payment rate** is the MTFX rate of the day the money was bought — on the payment or the supplier deposit.
- The gap between the two is an exchange gain or loss, and QuickBooks books it. Do not change the payment rate to match the bill.

**How to type a rate**
- Always CAD per 1 USD — multiply, never divide. For example 1 USD = 1.3850 CAD → type 1.3850, not 0.7220.

**Good to know**
- Changing the document date later (**Edit invoice details…**) does not change the rate or the cost.
- Once a bill has gone to QuickBooks, IMS does not send its rate again.
- Which rate to use as the standard rate, and the cost rate for an order paid in advance, are questions for the accountant.

<a id="purch-undo"></a>
## Cancel, restore or delete
<!-- screen: po.html · BUILD 2026-11-24 · po amt v1b ; invoices.html · BUILD 2026-11-26 · inv cred v2a ; charges.html · BUILD 2026-11-23 · chg due v1 -->
<!-- who: office -->

**Purchase orders**
- **More ▾** › **Cancel PO** (under the line): "It stays on the list with a cancelled tag and its lines are kept. You can restore it later."
- **Restore** (at the front on a cancelled PO): "It goes back to the state it was in before it was cancelled."
- **More ▾** › **Delete** (under the line) — only a PO that was never confirmed: "The order and its lines disappear for good."

**When IMS says no**

| IMS says (shortened) | What to do |
|---|---|
| is closed (receiving finished) — a closed order cannot be cancelled | Correct it with a credit or a [stock adjustment](03-inventory.md#stock-adjustments). |
| has … receipt line(s) — a received order cannot be cancelled | Same. Receipts stay as they happened. |
| was confirmed on … — cancel it instead | Use **Cancel PO**. |
| is referenced by … invoice/credit document(s) | Remove those lines or delete those documents first. |
| has … charge allocation(s) | Remove the PO from the charge first. |
| has … split document(s) pointing at it | Deal with the split order first. |

**Invoices, credits and charges**
- **Cancel** — **More ▾** › **Cancel invoice…** or **Cancel credit note…** (on a charge, **Cancel**), under the line: "It stays on the list with a cancelled tag and drops out of the money." **Restore** at the front brings it back.
- **Reopen** (**More ▾**, under the line) takes a confirmed invoice or charge back to draft.
- **Delete** (**More ▾**, under the line) — an invoice never confirmed: "The number becomes free for this supplier again." A credit note cannot be deleted.
- After the warehouse has received against an invoice, it cannot be reopened or cancelled — use a credit note.
- **Restore** of a cancelled credit note is refused when one of its **Not received** lines is on a line that was settled at receiving with no credit (**Substituted** or **We counted it wrong**), or when going back to confirmed would credit more than is still missing — for example because another credit covered it meanwhile. IMS names the credit, the line and the receipt.
- A draft charge, PO or invoice that has a document (PDF) added cannot be deleted for now, even after you remove the document — **Cancel** it instead. A cancelled charge's number cannot be used again for the same biller.

**Payments**
- **Delete** only — see [Pay suppliers](#purch-payments).

<a id="purch-statuses"></a>
## What each status means
<!-- screen: po.html · BUILD 2026-11-24 · po amt v1b ; invoices.html · BUILD 2026-11-26 · inv cred v2a ; charges.html · BUILD 2026-11-23 · chg due v1 -->
<!-- who: all -->

**Purchase orders**

| Status | Meaning |
|---|---|
| Draft | The office is writing it. |
| Ordered | Confirmed — waiting for the supplier to send. |
| Receiving | Part has arrived — the rest is still coming. |
| Received | Everything arrived — the office finishes it (invoice · charges · payment · complete). |
| Completed | Done. |
| Cancelled | Cancelled. |

- A PO split off another shows "split from PO-…".
- An orange **Backorder** chip: "Split off from another PO and still waiting — no confirmed invoice yet". The status filter **Backorder** lists them.
- The payment filter: **Unpaid**, **Partly paid**, **Paid**.

**Invoices, credits, charges and receipts**
**Draft** · **Confirmed** · **Cancelled**.
Filters: invoices — **Invoices**, **Credits**, **Unpaid only**, **Credit due only** · charges — **All kinds**, **Unpaid only**, **Not fully allocated**.

<a id="purch-csv"></a>
## CSV downloads
<!-- screen: po.html · BUILD 2026-12-01 · po csv v2 ; purchasing.html · BUILD 2026-11-16 · pur v5 -->
<!-- who: office, accounting -->

- On the **Purchase Orders** list: **↓ CSV ▾** › **Orders** (one row per PO) or **Lines** (one row per PO line — up to 500 POs). Every PO that matches the filters downloads — all pages, not only the one on screen.
  - The column **Unpaid (per invoice — do not add up)** is the supplier invoice's unpaid amount. When one invoice covers two POs, both rows show the same amount — do not add the column up.
- **More ▾** › **↓ PO CSV** on a confirmed PO — the file you send to the supplier (see [Confirm a PO and send it](#purch-confirm)).
- On **Reorder Planner**: **↓ CSV** (the order list or all products, for one supplier or all), **↓ Dead Stock CSV** and **↓ Forecast CSV**.
- SKUs and barcodes open in Excel as text.

<!-- rulings: 88, 92, 99, 389, 391, 396, 400, 481, 550, 606, 607, 616, 621, 691, 692, 697, 704, 707, 709, 711, 713, 714, 715, 719, 720, 723, 725, 732, 733, 734, 735, 759, 765, 776, 1253, 1257, 1269, 1270, 1273, 1508, 1509, 1513, 1515, 1569, 1578, 1604, 1608, 1609, 1666, 1669, 1677, 1679, 1759, 1760, 1953, 2024, 2025, 2026, 2027, 2028, 2030 -->
