# 1. Sales

<!-- sections 1-21 written (manual-1a ~ 1d) · sections follow the order of the work, not the order of the screens -->
<!-- out of this chapter: Discount Rules and Issue coupons -> chapter 7 Settings · Park -> chapter 5 POS · Action Centre -> chapter 6 · counter orders (Hand over — ship and invoice…) stay in this chapter -->

<a id="sales-customers"></a>
## Find or add a customer
<!-- screen: customers.html · BUILD 2026-12-07 · cs sp v1 · dk1 -->
<!-- who: sales, office -->

**What it is**
The **Customers** screen (**Sales ▾** › **Customers**) holds every customer: name, price terms, addresses, contacts, stores and order history.

**When**
Before a new order, when a customer calls with a change, or when a new customer buys for the first time.

**How to find a customer**
1. Open **Customers**. Type in **Search name, email, phone, city, postal code** — part of the name, display name or tax number, or a contact's email, name or phone, or an address (street, city, postal code). Contacts and addresses are searched from 2 letters. Type a phone number the way it was saved. A small line under the name shows what matched.
2. **Active only** is ticked at the start. Untick it to see customers that were turned off.
3. Tick **New — not reviewed** to see only new customers a manager has not checked yet. They also show on the [Action Centre](06-action-centre.md#action-new-customers).
4. To find who owes the most, choose **Sort**: **Open A/R — largest first**, **Overdue — latest first** or **Credit / on account — largest first** (or click the column title). These sorts show only the customers that have something in that column.
5. Click a customer. You see **Price tier**, **Discount %**, **Price list**, **Payment term**, **Currency**, **Bill to**, **Default warehouse**, **Tax rule**, the **Stores** card, **Order history**, **Addresses** and **Contacts**.

**↓ Export…** on the wide list downloads the customers that match the filters, with the columns you pick — see [↓ Export…](00-getting-started.md#start-search-filter).

**How to add a customer**
1. Press **+ New customer**.
2. Fill in **Name \*** (the only box you must fill), and **Default warehouse**, **Tax number**, **Tags** and **Note** if you know them.
3. Fill in the billing address. Leave **Shipping address is the same** ticked, or untick it and fill in the shipping address.
4. Fill in a contact: **Name**, **Phone**, **Email** and so on. **Marketing email** is **Unknown**, **Opt in** or **Opt out** — choose what the customer told you.
5. Press **Create**.
6. If IMS shows a ⚠ line, read it. For example "1 active customer(s) already have the name …" lists the customers with that name. If the new customer is really someone else, press **Confirm and save**. If it is the same customer, press **Cancel** and use the one that exists.
7. A ✕ line means nothing was saved. Fix what it says and press **Save** again.

**How to change a customer**
1. Open the customer and press **Edit** to change the name, notes, tax number or default warehouse.
2. In **Addresses** or **Contacts**, press **+ Add**, **Edit**, **Make default** or **Remove** on a row.
3. On a shipping or business address, set **Delivery to** (**Auto**, **Business** or **Home (residential)**), **Tailgate (no loading dock)** and **Inside delivery**. "These go into freight quotes for this address automatically. Staff can still change them on a quote."
4. **Default carrier** › **Change**: "New orders for this customer start with this carrier. Freight quotes pick this carrier's cheapest rate first."
5. **Carriers to avoid** › **Change**: tick the carriers this customer does not want. "Their freight quotes are greyed out and cannot be picked — in the warehouse and at Ship & invoice."

**Needs the master key**
- New customers start with the standard terms: Wholesale · 0% · C.B.S · CAD. A person with the master key changes them in **Edit** (price tier, discount, payment term, currency, accounts).
- **Reviewed** › **Mark reviewed** clears the "new — not reviewed by a manager" mark.
- **Bill to** › **Change** sends this customer's invoices to another customer.
- **Price list** › **Change** puts a price list on the customer (agreed prices per SKU) or takes it off — **None — use tier prices**. The line shows the list's name, or **none — tier prices**. See [Price lists](07-settings.md#set-price-lists).
- **Set parent** makes this customer a store of a head office. On a head office, **+ Add store** opens **Add a store to …**: pick the store, leave **Send its invoices to …** ticked to bill the head office, and press **Add store**. **Detach** takes a store off.
- **Deactivate** turns a customer off. **Activate** turns it back on.
- **Other store** › **Link…** opens **Same person on the other store — …**. "Pick this person's customer on the other web store (an AONE customer for a wholesale customer, or the other way round)." IMS shows both customers with their price tiers and whether the e-mail, phone and name match (✓ or ✗). When nothing matches it warns: "Nothing matches between the two — make sure it really is the same person." Press **Link**.
- **Other store** › **Unlink** takes the mark off: "They stay two separate customers — only the "same person" mark goes."

**Managers and above**
- **Backorder emails**: **Turn on** / **Turn off** — whether the customer gets an email when backordered items can ship.
- **Final invoice emails**: **Make automatic** / **Make manual** — whether the invoice PDF is emailed by itself when it is issued.

**Good to know**
- **Split invoice by store** on a head office gives each store its own invoice when several stores ship together. It does not change who is billed.
- **Include in email** on a contact decides who gets document emails (invoice, PROFORMA, sales order, credit note). Every contact with it ticked gets them — on the bill-to customer and on the store the document is for. When no contact has it ticked, the email goes to the default contact.
- A store billed to its head office: the store's contacts get their own email that starts with the store's name, and the head office's contacts get one that starts with the head office's name. An address that is on both gets one email only — from the head office side. See [Print and email](#sales-print-email).
- **Order history** shows orders in IMS and orders from before IMS, back to February 2022 — only the orders under this customer's own name. Orders before November 2025 appear only when the customer's name matched exactly. A head office does not show its stores' orders: open the store from the **Stores** card.
- The wide list shows **Open A/R** (what is still owed on open invoices) and **Overdue** (the part past its due date) for the customer who is billed. A store billed to its head office shows **billed to head office** — look at the head office. **Credit** and **On account** are the customer's own row.
- **On account** is money the customer already paid that is not attached to an invoice: an overpayment, a prepayment, or money kept for the customer from before IMS (this includes credits and return credits from before IMS). **Credit** is credit notes issued in IMS that are not used yet. Both attach themselves when the next invoice is issued.
- The **Balance** card on a customer shows, per currency, **Open invoices**, **Open A/R**, **Overdue**, **Credit owed**, **Money on account**, **Held for orders** and **Available to use** (money on account + credit owed − held for orders), and the overdue invoices. A chip at the top shows when invoices are past due. A customer billed to another customer says so — the balance is kept there.
- When currencies are mixed, the list adds the numbers as they are — it does not convert them.
- **Other store** shows "The same person's customer on the other web store (aonebeauty.com ↔ asung.ca)." — its name, price tier and how it was linked: "linked by hand", "linked when the web order's customer was created" or "linked when the sign-up was approved", with who and when. Click the name to open that customer. "Shown only — prices, balances and payment terms stay separate." Each shop's orders keep going to that shop's own customer.
- A customer can be linked to one customer only. Two customers on the same shop's side cannot be linked — they are duplicates, not one person on two shops. A customer that is turned off, or was merged into another customer, cannot be linked.
- **Display name** is also the customer's name in QuickBooks, so customers may see it on what QuickBooks sends. When it is empty, the name is used. The screen says: "Also used as this customer's name in QuickBooks, so customers may see it. If QuickBooks already has another customer with the same name, put a different name here (e.g. add the city), then Retry the send." Do not use a colon, a tab or a line break in it — QuickBooks refuses the name.

**Watch out**
- Changing **Bill to** changes new orders only. "Orders already created keep the bill-to they were made with."
- A customer that is turned off cannot get a new order.

<a id="sales-new-order"></a>
## Start a new sales order
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; ims-overdue.js · BUILD 2026-10-26 · overdue v1 -->
<!-- who: sales -->

**What it is**
A sales order starts as a **Draft**. You can change everything on a draft. Nothing is reserved in the warehouse yet.

**When**
When a customer orders by phone, by email or in person.

**How**
1. Open **Sales ▾** › **Sales Orders** and press **+ New sales order** (or **+ New** above the narrow list).
2. Type the customer's name in **Search customer by name** and click the customer. Only active customers are listed.
3. Choose the **Channel** (see below) and the **Warehouse**. The warehouse starts as the customer's default warehouse.
4. Press **Create**. The draft opens with its number, for example `SO-99001`.
5. If the customer has invoices past their due date, the window **Overdue invoices** opens first. It lists each **Invoice**, its **Due** date, **Days overdue** and **Still owed**, and any money or credit already on account. "This does not stop the order. It is a reminder to ask about payment." Press **OK** to close it.
6. If a ⚠ message appears after **Create**, read it — for example the customer has no shipping address.

**The three channels**
- **Warehouse** — picked and packed in the warehouse. Most orders.
- **Counter** — handed over at the counter. Managers and above: choose **Counter** here, **Confirm** the draft, then press **Hand over — ship and invoice…** when the customer takes the goods.
- **Service** — a service billed on its own, with no goods (for example a prep job). You add its lines with **Add a service** — see [Add lines](#sales-add-lines).

**The top of the draft**
"Tax, price tier, discount and addresses are copied from the customer. You can change them on the draft."
- **Warehouse**, **Order date**, **Required by**, **Reference** (the customer's PO number), **Payment term**, **Price tier**, **Customer discount %**, **Order discount %**, **Coupon**, **Carrier**, **Tax rule**, **Comments** and **Shipping notes** — click a value to change it.
- **More ▾** › **Ship to…** changes the delivery address for this order only. **Saved address** lists the customer's addresses — pick one to fill the fields, change anything you need, then press **Save**.
- After the warehouse finalizes the order, the ship-to is changed in the Ship & invoice window instead — see [Change the ship-to of a packed order](#sales-change-ship-to).
- **Tax rule** starts as **Auto — from ship-to province**.

**Watch out**
- **Overdue invoices** counts only invoices past their due date. An invoice not yet due, or with no due date, does not open it. IMS looks at the customer who pays the invoices — if the order's customer is billed to another customer, the window says "This customer is billed to …". The same window opens at the counter (see [Ring up a sale](05-pos.md#pos-sale)).
- The top of an open order shows chips **Open invoices** and **Overdue** (count and amount, in this order's currency) for the customer who pays the invoices — the same numbers as at the counter. They do not stop the order. Click one to open that customer's **Balance** card.
- Changing the province or country in **Ship to…** picks the tax rule again from the new address. A tax rule you set by hand is reset.
- The **Order date** decides which deals and coupons count. Change it only when the customer really ordered on another day.

<a id="sales-add-lines"></a>
## Add lines
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**What it is**
Lines are the products on the order. You can pick them one by one, or paste many at once from a spreadsheet.

**How — pick from a list**
1. On a draft, press **Add lines**.
2. Type a SKU, product name or barcode. Click the products you want. They move to the list below.
3. Type the **Qty** for each one.
4. For a free line, choose a reason in **Free?** (**sample**, **promotion**, **replacement** or **other**). **other** needs **Reason (internal) — required**. It is not printed.
5. To tell the customer something about a line, type it in **Note to customer**. It is printed on the order and the invoice.
6. Press **Check** to see what will happen, then **Add lines**.
- Managers and above: tick **Include sets (cases · packs)** to see case and pack SKUs. Without it, sell a case as its single SKU × the number in the case.

**How — paste from a spreadsheet**
1. Press **Paste lines**.
2. Paste one product per row: SKU, quantity and, if you want, a price. Columns copied from a spreadsheet work as they are. If you type commas between columns, write prices without thousands commas (1250.00, not 1,250.00).
3. Press **Check**. Each row gets a **Verdict**: **ok**, **merged into the existing line**, **not found**, **inactive product**, **no price — confirming is blocked until it gets one**, and so on.
4. Fix the rows that are not ok, press **Check** again, then **Add lines**.

**How — a note to the customer on a line**
1. On the order, press **+ note** on the line (or **✎ note** to change one).
2. IMS asks: "Note to the customer — printed on the order and invoice (one line, up to 500 characters). Leave it empty to remove the note." Type it and press OK.
3. The note shows under the product with ✉. A note for staff shows as "Internal:" and is not printed.
- This works on orders from Shopify too, and after the order is confirmed or invoiced. It does not work on a cancelled order or on the parts of a combo.
- An invoice prints the note as it is when the invoice is printed.

**Prices**
- A line without a price gets the usual price: price tier, then the best discount (see [Discounts, deals and surcharges](#sales-discounts-deals)).
- A price you give is final. The order discount and coupons do not apply to that line.
- Under **Disc %**, a line with a hand price shows how far it is from the list price, for example "−25.1% vs list". It is shown only.
- Do not type a **Disc %** on a line with a hand price — IMS works the discount out from the list price again and your price is gone. For a further discount, type the final **Unit** price, or use a deal.
- In the **Lines** table, change **Qty**, **Disc %** or **Unit** in the cell. **↺** puts the system price back. **✕** removes the line.
- **Price from** tells you where the price came from: **customer**, **deal · …**, **set discount**, **discount by hand**, **price set by hand** or **free · …**. Next to a price set by hand you see who set it and when, for example "by Staff C".
- Under the quantity, **available** shows what this warehouse has free now, and the other warehouse next to it (for example "available 3 · ED 4"). It turns red when this warehouse has less than the quantity (see [Find stock](03-inventory.md#stock-availability)).
- On a confirmed order it reads **free now** (for example "free now TO 0 · ED 4"): stock left after every reservation, this order's included. It is colored only on lines still waiting (backorder or preorder) — green where that many are free.

**Clear lines…**
Press **More ▾** › **Clear lines…** (under the line) to remove every line of a draft at once. The window says how many lines go. Charges stay, and a coupon stays and applies again when lines come back. Press **Remove … lines** to do it.

**Service orders**
On a **Service** draft, press **Add a service**. Choose the **Service**, type **Quantity** and **Unit price**, add a **Description** if you want, and press **Save**. The **Amount** is quantity × unit price.

**Watch out**
- "same SKU at another price — change that line instead": change the line that is already there.
- A combo is changed or removed on its combo line. The component lines under it follow.
- Web orders have no **Clear lines…**.

<a id="sales-discounts-deals"></a>
## Discounts, deals and surcharges
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**What it is**
IMS works out discounts by itself, in two layers.
1. **The line layer.** Each line gets **one** discount: the biggest of the customer's discount, a deal on that product, or the set discount. They are **not added together**.
2. **The order layer.** The whole order gets **one** order discount: the biggest of an order discount rule or a coupon. It comes **on top of** the line layer.

**Example**
Customer A has a customer discount of 10%. A deal gives 15% on product X. The list price of X is $20.00.
- The line gets 15% — the bigger one, not 25%. **Unit** = $17.00. **Price from** shows **deal · …**.
- A coupon gives 5% on the order. The 5% comes off after the line discount: **Net unit** = $16.15.

**Discounts set by hand**
- Type a % in a line's **Disc %** to set it by hand. Clear the box to go back to the system discount.
- A line with a price or discount set by hand gets no order discount. **Net unit** says so.
- Type a % in **Order discount %** to set it by hand. It beats rules and coupons. If a rule later gives more, IMS says "A discount rule now gives more than the order discount % set by hand — clear Order discount % to go back to the rules."

**Reprice**
1. Press **More ▾** › **Reprice** to requote every system line with today's rules — order date, tier, customer discount, deals.
2. Lines with a manual price or discount stay as they are.
3. When deals change after the order was made, the button shows as **Reprice ●** at the front, outside **More ▾**. The list filter **Draft — reprice suggested** finds those orders.

**Surcharges**
A surcharge (for example a US tariff) is charged per unit on top of the price and shows as its own line on the invoice.
1. Press **+** in a line's **Surcharge** cell, or tick several lines and press **More ▾** › **Set surcharge…**.
2. Type a **Name**, choose **Charge as**: **% of the unit price** or **$ per unit**, and the amount.
3. Press **Save on picked lines**. **Clear on picked lines** takes it off.

**Watch out**
- A surcharge is not part of the order discount. Free lines cannot carry one.
- When an order is divided or split, its order discount is **locked** at what the customer first ordered. Line changes and **Reprice** do not change it.
- Deals and order discount rules are made on the **Discount Rules** screen — see [Discount rules and deals](07-settings.md#set-deals).

<a id="sales-price-list"></a>
## A customer's price list on orders
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office -->

**What it is**
Some customers have a **price list**: prices agreed with them, SKU by SKU (see [Price lists](07-settings.md#set-price-lists)). On their orders, a SKU on the list takes the agreed price by itself.

**On the order**
- A line priced from the list shows the tag **price list**: "The customer's agreed price list — order discounts and coupons still apply".
- A deal on the product and the customer's **Discount %** do not go on top of it. The order discount and coupons do.
- A SKU that is not on the list keeps its tier price.
- A list price set on a day counts from that day: IMS uses the price in force on the order date.

**Drafts follow the list — confirmed orders keep their prices**
- On a draft, price-list lines follow the list: when you change the quantity, press **↺**, merge lines or press **Reprice**, the line takes the list price in force.
- When the list changes, or a list is put on or taken off the customer, the customer's drafts show **Reprice ●**.
- **Reprice** moves tier-price lines to the list price, and lines that left the list back to the tier price. Lines priced by hand stay as they are — use **Apply price list…** for those.
- After **Confirm**, the order keeps its prices. To use the new list prices on a confirmed order, a manager takes it back to draft first with **Unconfirm** (see [Take an order back](#sales-undo)), then press **Reprice** (in **More ▾**, or **Reprice ●** at the front).

**Apply price list… — move lines to the list**
Use it when a draft already has lines with prices or discounts typed by hand, or lines made before the list was put on the customer.
1. Open the draft and press **More ▾** › **Apply price list…**. The button shows only on drafts of a customer with a price list (the order's customer or its bill-to), and not on web orders.
2. The window lists the lines that can take the agreed price: what they are now (**price set by hand**, **discount by hand** or **tier price**), **Unit now**, **Agreed** and the amount. "These lines can take the agreed price. Untick any you want to keep as they are — for example a hand price that already includes a discount."
3. Untick the lines you want to keep. Press **Apply**. IMS says "Applied the price list to n line(s)."
4. The lines that moved become **price list** lines, so the order discount and coupons apply to them.

**Good to know**
- Web-order lines, combo parts, free lines and B-grade lines are never moved.
- "Nothing to apply — every line of SO-99001 on the price list "…" already uses it."
- "This customer has no price list — set one on the customer first (Customers → Price list)."
- When nothing is left for **Reprice** to move, **Apply** also clears **Reprice ●**.

<!-- SCREENSHOT: sales-price-list-1 · Apply price list window with lines ticked -->

<a id="sales-coupons"></a>
## Use a coupon
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**What it is**
A coupon is a code that gives an order discount. Each coupon belongs to one customer.

**How**
1. On a draft, type the code in the **Coupon** box and press **Apply**.
2. IMS shows the code with **applied · …%**, or **not used** and the reason.
3. To use another code, type it and press **Replace**.
4. To take the coupon off, press **✕** next to it. The customer can still use it on another order.

**Why a coupon is not used**

| IMS says | What to do |
|---|---|
| the order already gets a bigger discount | Nothing — the bigger discount wins. |
| the order is below the minimum amount of the coupon's deal | Add lines, or leave it. |
| the order discount % was set by hand | Clear **Order discount %** if the coupon should count. |
| it belongs to another customer | Check the customer. |
| it was already used on another order | It cannot be used twice. |
| it expired before the order date | The order date is after the coupon's last day. |
| it was voided · its deal is switched off · its deal no longer takes coupons | Ask your manager. |

**Good to know**
- A coupon counts if the **Order date** is on or before its last day — even when the order is confirmed later.
- The coupon is used up when the order is confirmed. If that order is cancelled or taken back to draft, the coupon can be used again.
- If the coupon is not used when the order is confirmed, IMS takes it off the order and the customer keeps it.

**Watch out**
- Coupons are made on the **Discount Rules** screen — see [Coupons](07-settings.md#set-coupons).
<a id="sales-confirm"></a>
## Confirm an order
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, manager -->

**What it is**
Confirming turns a draft into a real order. At that moment IMS:
- reserves the stock in the order's warehouse,
- fixes the prices and discounts,
- uses up the coupon,
- moves anything it cannot reserve into a new order of its own — a **backorder** order or a **pre-order** order.

**When**
When the customer's order is final.

**How — Managers and above**
1. On a draft, press **Confirm…**. The window **Confirm SO-99001 — preview** opens. Nothing is saved yet.
2. Read each line: **Ordered**, **Result**, **Reserved**, **Backorder**, **Preorder**.
3. Tick **Preorder?** on a line that should wait as a pre-order — a promise to ship when the stock comes.
4. Tick **Confirm on hold — do not reserve stock for the whole order** when the order must wait (see [Hold](#sales-release)).
5. Press **Confirm**. If there is nothing to report, the window closes by itself. Otherwise it says "Confirmed — check the result above, then Close."

**Result words**

| Result | Meaning |
|---|---|
| Reserved | The whole line is reserved. |
| Partly reserved | Part of the line is reserved. The rest moves to a backorder order. |
| Backordered | Nothing could be reserved. The line moves to a backorder order. |
| Preorder | The line moves to a pre-order order. |
| On hold | The order was confirmed on hold. Nothing is reserved. |

**Example**
SO-99001 for Customer A asks for 30 of product X. The warehouse has 18 free.
- **Reserved** 18 · **Backorder** 12.
- The window says "Split off: SO-99001a backorder (1 line)".
- SO-99001 keeps the 18 and can go to the warehouse. SO-99001a holds the 12 and waits on the **Backorders** screen.

**Good to know**
- **Taken over backorders.** When you confirm a new order, IMS closes older open backorders of the same customer for the same product, oldest first. The window lists them under "Backorders taken over from earlier orders". The new order now carries that demand.
- A line with **no price** blocks confirming. Give it a price first.
- Staff without the manager role do not see **Confirm…**. Ask your manager to confirm.
- **Counter orders** — Managers and above: press **Confirm** on a counter draft. "Every line is reserved as it is — counter orders never split or backorder."
- **Service orders** — anyone who works on sales orders presses **Confirm** on a service draft. The invoice is then issued with **Invoice…** (see [Ship & invoice](#sales-ship-invoice)).

<!-- SCREENSHOT: sales-confirm-1 · Confirm preview window with Reserved, Backorder, Preorder columns and the "Split off" line -->

<a id="sales-release"></a>
## Send an order to the warehouse
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office -->

**What it is**
**Release to WMS** sends a confirmed order to the warehouse. It appears on the warehouse manager's **Split & Waves** screen (see [Split orders into batches and waves](04-wms.md#wms-waves)). Its status becomes **Released to WMS**, then **Working** when picking starts.

**How**
1. Open a confirmed warehouse order.
2. Press **Release to WMS**. There is no question window — you can still take it back with **Recall from WMS** (see [Take an order back](#sales-undo)).

**When the button is grey**
Point at it to see why:
- "Release the hold first — an order on hold cannot go to the warehouse"
- "Proceed or clear the backorder / preorder lines first" — a backorder or pre-order order goes to the warehouse only after its stock is reserved (see [Backorders](#sales-backorders)).

**Hold — Managers and above**
A hold releases the order's reserved stock for other orders and keeps the order waiting.
1. On a confirmed order with reserved stock, press **More ▾** › **Hold**.
2. IMS asks: "Put SO-99001 on hold? Reserved stock is released for other orders; the lines stay on the order. Release the hold later to reserve again." Press OK.
3. To end the hold, press **Release hold**. IMS reserves again as far as stock allows. The window **Hold released — SO-99001** shows the result. Whatever is short becomes a backorder order.

**Watch out**
- A hold is for the whole order, never one line.
- After **Release hold** you may get less than before — other orders may have taken the stock.

<!-- SCREENSHOT: sales-release-1 · a confirmed order with Release to WMS greyed and its reason showing -->

<a id="sales-undo"></a>
## Take an order back
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office, manager -->

**What it is**
Each step can be taken back one step at a time: from the warehouse to **Confirmed**, and from **Confirmed** to **Draft**.
The buttons on this page are in **More ▾**, under the line (see [Lists and details](00-getting-started.md#start-list-detail)).

**Recall from WMS**
1. On an order that is **Released to WMS**, press **More ▾** › **Recall from WMS**.
2. IMS asks: "Recall SO-99001 from the warehouse? It goes back to Confirmed and leaves the WMS Split screen." Press OK.
- Once the warehouse starts (**Working**), the button is grey: "The warehouse is working on it — ask the warehouse manager to send it back first" (see [WMS Admin](04-wms.md#wms-admin)).

**Delete draft**
1. On a draft, press **More ▾** › **Delete draft**.
2. IMS asks: "Delete draft SO-99001? It has never been confirmed, so it disappears — the number is not reused." Press OK.
- Only a draft that was never confirmed can be deleted. A draft that was confirmed once and then unconfirmed has no **Delete draft** — a manager presses **Cancel order…** instead, so the order stays on record (see [Cancel an order](#sales-cancel)).

**Unconfirm — Managers and above**
- A manager can unconfirm only orders of the locations ticked for them in Staff (no location ticked = every location). Supervisors and admins can unconfirm any order.
- Another location's order: "Order SO-99001 is in (its location) — you can unconfirm only orders of your locations (ask a supervisor) — nothing was saved".
1. On a confirmed order still in IMS, press **More ▾** › **Unconfirm**.
2. IMS asks: "Unconfirm SO-99001? Reserved stock is released and split-off backorder/preorder orders come back into this one (manager — orders of your locations)." Press OK.
3. The order is a draft again. Its backorder and pre-order orders from that confirmation (for example SO-99001a) are back inside it. Backorder lines it had taken over from older orders are reopened, and IMS says how many.
- A coupon used by the order can be used again.
- A confirmed service order goes back to draft the same way.

**When Unconfirm says no**

| IMS says (shortened) | What to do |
|---|---|
| only a confirmed order still in IMS can be unconfirmed (if it went to the warehouse, roll it back in WMS first) | Recall it, or ask the warehouse to roll it back first. |
| was itself split off at confirmation — unconfirm the original order … instead | Unconfirm the original (SO-99001, not SO-99001a). |
| has a hand-made split order … (cancel or merge it first) | Deal with the divided order first. |
| was split again after confirmation | Unconfirm only undoes the split made at confirmation. |
| Split order … was changed after the split | It is no longer possible — cancel or change the orders instead. |

**Counter orders — Managers and above**
Press **More ▾** › **Reopen as draft**. "Reserved stock is released."

**Watch out**
- To close an order for good, see [Cancel an order](#sales-cancel).

<a id="sales-divide-merge"></a>
## Divide or merge orders
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales, office -->

**Divide — Managers and above**
Use it when part of an order should go on its own — for example Customer A wants 10 of the 30 boxes now and the rest next week.
1. On a confirmed order, press **More ▾** › **Divide…**.
2. In **Move**, type how much of each line goes to the new order — a whole line or part of it.
3. Press **Check**, read the result, then press **Divide**. IMS shows "New order: …".
- The reserved stock goes with the lines. The new order keeps the same header (customer, terms, addresses).
- A combo moves in whole combos.

**Merge**
Use it when the customer sent several orders that should ship as one.
1. On a draft, press **More ▾** › **Merge…**. The window lists the warehouse orders of the same customer, warehouse and currency that are still draft or confirmed.
2. Tick two or more and press **Preview**.
3. Read **Orders**, **Header from**, **Order date** and the lines, then press **Merge**. A **new draft** opens.

What a merge does:
- The header comes from the oldest order. Where headers differed, the window shows it — change it on the new draft.
- The **Order date** is the day of the merge.
- Line prices stay as they were, marked as set by hand. If today's price would be better, the window says so — change the line if you want.
- Freight does not move — add it again. Deposits move to the new order.
- The old orders close as merged. There is no undo.
- The new order is a draft, so nothing is reserved. **Confirm** it again to reserve the stock.

**Merge — Managers and above**
- An order that is already confirmed can be merged only by a manager ("A confirmed order is included — a manager has to do this merge.").
- On a confirmed order the **Merge…** button shows only to managers.

**Change warehouse — Managers and above**
- A manager can change the warehouse only of orders in the locations ticked for them in Staff (no location ticked = every location). Supervisors and admins can change the warehouse of any order.
- Another location's order — IMS says no when you press **Preview**: "Order SO-99001 is in (its location) — you can only change the warehouse of orders in your locations (ask a supervisor) — nothing was saved".
- After the move the order belongs to the new warehouse. A manager who does not have that location ticked cannot move it back — ask a supervisor.
1. On a confirmed order that has not gone to the warehouse, press **More ▾** › **Change warehouse…**.
2. Choose **Move to** and press **Preview**, then **Change warehouse**.
- "Reservations here are released and taken again in the new warehouse. Whatever it does not have becomes a backorder order."

**Watch out**
- An order with an open backorder cannot be merged. Proceed the backorder first (see [Backorders](#sales-backorders)), then merge.

<!-- SCREENSHOT: sales-divide-merge-1 · Merge preview: Orders, Header from, Order date and the line list -->

<a id="sales-backorders"></a>
## Backorders
<!-- screen: so-backorders.html · BUILD 2026-12-01 · bo mail csv v2 -->
<!-- who: sales, office -->

**What it is**
A backorder is what a customer ordered but we could not reserve when the order was confirmed. It waits in its own order (for example SO-99001a) until the stock comes in. A pre-order waits the same way.
Shortages found in the warehouse become backorders too — see [When an item is short](04-wms.md#wms-pick-short).
**Sales ▾** › **Backorders** has four tabs: **Arrivals** (opens first), **Insights**, **All backorders** and **Emails**.
**Arrivals**, **Insights** and **All backorders** have a store filter: **All stores**, **Warehouse Backend** (orders made in IMS), **Web — asung.ca**, **Web — aonebeauty.com**.

**Arrivals**
- **Ready to ship now** at the top lists backorders that can ship from stock right now.
- Below it is the stock that came in and the customers waiting for it. Customers of the same branch come first. **Other branches** are grey — move the stock or the order's warehouse first.

**Proceed — Managers and above**
1. Press **proceed** on a row (on **Arrivals** or **All backorders**), or **Proceed backorder…** on the order itself.
2. The window **Proceed SO-99001a — reserve stock that is here now** shows **Reserved** and **Still backordered**. Press **Proceed**.
- Proceed works on the whole order — its other backorder lines are reserved too, as far as stock allows.
- After that the order can be sent with **Release to WMS**.

**All backorders**
Every backorder and pre-order line. Filter by **Open**, **Ended (backorders)** or **All**, by customer, supplier, brand, SKU, **Arrived since** and dates. **↓ CSV** downloads what the filters show.

**Send backorder notice — Managers and above**
Emails the customer by hand that backordered items can ship. "Orders from aonebeauty.com are not emailed automatically" — use this for them.
1. On **All backorders**, tick the open backorder lines.
2. Press **Send backorder notice…**. The window lists the emails that will go out, and the customers or lines that will not, with the reason (for example "already emailed" or "no stock to fill it yet").
3. Press **Send N emails**. A customer with backorder emails switched off is asked about first — the notice is sent anyway if you agree.
- "Each line is emailed once — after this, the automatic runs leave these lines alone."

**Insights**
How much we lose to backorders (**Lost sales**) and which SKUs keep missing. Click a SKU to see its orders.
- Managers and above: **mark…** takes a lost sale out of the count when it was not real demand (**Staff error**, **Duplicate entry**, **Test**, **Other**). **unmark** puts it back.

**Emails**
Arrival emails to customers, one run per branch on each scheduled morning. **Only runs with a problem** shows what needs a check.
- This tab shows backorder arrival emails only. Document emails (invoices, credit notes and so on) are in **Sales ▾** › **Emails** — see [Sent document emails](#sales-emails).
- **↓ CSV ▾** › **Emails** (one row per email) or **Lines** (one row per backordered line in each email, with SKU and quantity) — the emails that match the filters.
- Managers and above: on an email that needs a check, **Close as sent**, **Send again** or **Cancel**.
- Whether a customer gets these emails is set on the customer — see [Find or add a customer](#sales-customers).

**How a backorder ends**

| Ended | Meaning |
|---|---|
| Taken over by a new order | The customer ordered the same product again and that order was confirmed. |
| Proceeded (stock reserved) | Stock came and a manager proceeded it. |
| Expired | 90 days after the original order date, nobody proceeded it. |
| Cancelled | Someone cancelled it. |
| Merged | It was merged into another order. |

**Watch out**
- Expiry counts from the **original** order date, not from the day it split.
- A backorder of a free line (for example a replacement) never expires and is never taken over. It ends only when it is proceeded or cancelled.
- A pre-order never expires and is never taken over either. It waits until it is proceeded or cancelled.

<!-- SCREENSHOT: sales-backorders-1 · Arrivals tab: Ready to ship now and the waiting customers under one arrival -->

<a id="sales-charges"></a>
## Shipping fees and other charges
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: office -->

**What it is**
A charge is an amount-only line on the order — freight, a packing fee and so on. It goes on the invoice under the products.

**When**
Freight is usually added at **Ship & invoice**, when you know the real cost. Add it earlier when the customer agreed a price in advance.

**How**
1. On a draft, press **More ▾** › **Add a charge**. On a service order draft the button is at the front.
2. **Name** starts as "Freight". Change it if this is another kind of charge.
3. Type the **Amount** (0 or more).
4. **Discount**: **none**, **%** or **$**, and the number.
5. **Description** if you want, and the **Account**. A new charge starts on **_99_** (freight sales). Pick another account when the charge is not freight.
6. Press **Save**. **✎** changes a charge, **✕** removes it.

**After packing — needs the master key too**
On a **Finalized** order, a person who works on sales orders **and** has the master key can still press **More ▾** › **Add a charge** (for example a packing fee). "The charge goes on the invoice when you Ship & invoice — the Ship & invoice window shows it."

**Good to know**
- Before **Ship & invoice**, freight on a warehouse order shows the tag **estimate**: "Before Ship & invoice the freight is an estimate — Ship & invoice updates this line with the actual freight".
- "Tax follows the order's tax rule."
- A discount shows as its own line on the invoice — freight and freight discount are kept apart.

**Service lines are shown apart from freight**
Service lines — final-sale items and the lines of a service order — are not freight, so the screens show them on their own:
- On the order: the totals show the services (**Services**, **Final sale items** or **Services & final sale**, by what is in them) next to **Charges** (freight and other charges). The charges area has two tables — the service table and the **Charges** table. With services and no freight line, there is no **Charges** table. **Lines CSV** ends with two parts too.
- On **Sales Invoices** the same: the totals, the **Orders** table (a **Services** column when there are any) and the lines (a service table and **Freight and charges**).
- In **Raise a credit note…** the services have their own table above **Freight and charges**.
- The papers are in [Print and email](#sales-print-email).

**Watch out**
- "A charge cannot be negative — money back is a credit note."
- Some web orders already paid their freight at checkout. **Add a charge** is not offered on those after packing.

<a id="sales-ship-invoice"></a>
## Ship & invoice
<!-- screen: so.html · BUILD 2026-12-09 · so fc v2 · dk2 -->
<!-- who: office -->

**What it is**
When the warehouse finishes an order, its status is **Finalized**. The office then presses **Ship & invoice**: the goods leave the books and the invoice is issued, in one step.

**When**
As soon as a **Finalized** order is ready to go. Usually the warehouse has already quoted and booked Freightcom at Finalize — the window then opens with the booking.

**How — one order**
1. Open the **Finalized** order and press **Ship & invoice…**.
2. At the top, **What the warehouse packed** lists each pallet or box with size and weight. "⚠ … unit(s) have no dimensions — ask the warehouse before quoting freight."
3. Under it, **Ship to** shows the delivery address. If it is wrong, see [Change the ship-to of a packed order](#sales-change-ship-to) before anything else.
4. **Freight** shows the Freightcom quote and booking. If the warehouse booked it, the carrier, tracking number and freight are filled in when the window opens. If not — or the quote is wrong — quote and book here: see [Freightcom — quote, book and label](04-wms.md#wms-freightcom).
5. Check the freight amount on the order's charge line, or type **Freight amount** for a new line. Empty means no freight line.
6. Check the **Carrier** and **Tracking number** (several boxes: separate with commas). Add **Shipping notes** if needed.
7. Press **Preview**. Read **What will happen**: for each line **Ordered**, **Ships** and **Short**, the charges, and the invoice.
8. Press **Ship & invoice** and confirm. This cannot be undone here.
9. The result shows **Invoice**, **Amount due** and **Still owed**, with **Print invoice** and **Email invoice…** buttons.

**When the freight will not quote or book — Shipping check**
1. Open the **Freight** box. At its bottom, **Shipping check** says what is in the way and what to press.
2. A "✕" line stops the next step; a "!" line is a note. Under each, "→" says what to do. Do that.
3. "✓ Shipping check: ready for …" means the next step can go ahead.
- It checks again when you tick or untick orders, and after a red message.
- "Do not roll the order back or cancel it to get past this — follow the steps above."
- When IMS does not know the refusal yet, it says so and the IMS administrator has already been told — leave the order as it is.
- You can also ask Claude "Why can't SO-99001 book freight?" — it gives the same answer.

**Several orders on one invoice**
1. In the same window, open **Other packed orders for …** — finalized orders of the same bill-to and currency (up to 30).
2. Tick the orders that ship together. Orders that share boxes or pallets with this one are ticked by themselves: "SO-99002 shares boxes or pallets with SO-99001 — ticked, they ship together." One that is not packed yet must be finished first.
3. **Get freight quotes** (or **Quote again**) quotes this order and the ticked orders — no others. If the ticked orders are not the ones on the quote, the **Freight** box says so and booking waits: "The ticked orders are not the ones on this quote — press Quote again first, then book."
4. When the booking is made, every order on it gets the same carrier and tracking number. The freight goes on one order only — choose it in **Freight goes on**. Orders that are not on one shipment each keep their own freight, carrier, tracking number and notes.
5. **Preview**, then **Ship & invoice**. "Orders invoiced together go on one invoice for this bill-to (or one per store, if the customer is set to split by store)."

**Carrier types**
- A carrier: "A tracking number is needed."
- **Pickup**: "the customer collects it. No tracking number." See [Pickup orders and tracking](#sales-pickup).
- **Delivery** (our truck): no tracking number.

**Counter orders — Managers and above**
1. On a confirmed counter order, press **Hand over — ship and invoice…**.
2. The window shows each line, the bin it comes from and the totals: **Invoice total**, **Paid for this order**, **Credit / balance used**, **Amount due**.
3. Press **Ship and invoice**. "Nothing blocks the hand-over — whatever is not paid stays as an unpaid invoice."
- Every line needs a bin. An empty bin stops the hand-over: "Pick a bin for line N (SKU) — type the bin it is taken from, or UNASSIGNED if it has no shelf yet."
- A product with no bin in this branch comes off **UNASSIGNED** (yellow box, From "no shelf yet"). Count it later in [Action Centre › Sold without stock](06-action-centre.md#action-sold-short).

**Good to know**
- Packed less than ordered: "the rest goes to a backorder order" (see [When an item is short](04-wms.md#wms-pick-short)).
- **Put back to the shelf**: a combo ships whole or not at all. If a combo cannot go complete, the list shows the extra components to put back in their bins.
- Items taken off with **Take off…** must be out of the box first — **Ship & invoice** waits until the warehouse marks their put back done.
- Payments already taken for an order attach themselves to its invoice.
- If something in the window changes after **Preview**, press **Preview** again.
- Under the preview, **Applied automatically when the invoice is issued** shows what the invoice will take by itself: **Prepaid for this order**, **Credit used** and **Money on account used**, then **Amount due** — the same amounts the invoice gets. When the orders make several invoices, each has its own line (**Invoice 1**, **Invoice 2** …). "Nothing is applied automatically" means the whole amount stays due.
- A credit note that goes back to a card through Shopify is not used: "⚠ Credit CR-99001 (…) is not used on this invoice automatically — it goes back to the card through Shopify." See [Credit notes](#sales-credits).
- **Last PROFORMA**: when a Ship Ready (PROFORMA) was emailed to the customer, the **Freight** box shows its freight. "The invoice freight follows the PROFORMA the customer was sent. The new quote is only for booking." When there is a new quote too, choose **Use PROFORMA freight** (the default) or **Use new quote** — each shows its amount, and the one in use has ✓. When the PROFORMA cannot be used, the box says why — for example "the ship-to changed after it was sent — not used" or "the email failed — not used".
- When an order on a freight quote is cancelled, that quote is closed. The other orders on it start again with **Get freight quotes**. A booking already made is left as it is.
- The Freight box also shows the Freightcom pickup and delivery status — see [Freightcom — quote, book and label](04-wms.md#wms-freightcom). After the order ships, the order still shows the delivery status under **Carrier**. All bookings: [Freightcom — shipment board](#sales-freightcom).

**The customer wants to take items off before shipping**
Press **Take off…** first — see [Take items off a packed order](#sales-take-off). It is saved at once, and **Ship & invoice** shows it under **Taken off before shipping**. Items that have already shipped come back with a credit note — see [Credit notes](#sales-credits).

<!-- SCREENSHOT: sales-ship-invoice-1 · Ship & invoice window with freight, carrier, tracking and "Other packed orders for …" open -->

<a id="sales-take-off"></a>
## Take items off a packed order
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: sales -->

**What it is**
The customer no longer wants some items on an order the warehouse has already packed (**Finalized**). **Take off…** takes them off the order **right away**: the quantity comes off the order, the stock is freed for other orders, and the warehouse gets a **Put back** task to take them out of the box. You can send the customer a proforma without those items now, and ship and invoice later.

**When**
Only on a **Finalized** order. Before the warehouse starts (**Confirmed**), change the quantity on the order instead. While the warehouse is still picking or packing, it is refused.

**How**
1. Open the **Finalized** order and press **Take off…** — or, in the **Ship & invoice** window, press **Take off…** next to "Customer wants something off SO-…?".
2. On each line, type **Take off now** — up to what is left (**Ordered** minus **Taken off**).
3. Choose a **Reason**: **Customer took it off**, **Not wanted** or **Other — write a note** (Other needs a **Note**).
4. Press **Preview**. It shows what goes back to the shelf (from which box to which bin), prices that change because the quantity changes, and the stock freed for other orders. "Preview ready — nothing has been saved yet."
5. Press **Take off now**. It is saved at once.
6. The warehouse takes the items out of the box and marks them done — see [Put back](04-wms.md#wms-put-back).

**Ship & invoice afterwards**
- The **Ship & invoice** preview lists **Taken off before shipping**: SKU, how many, the line, why, who and when, and whether the put back is still open.
- While a put back is open, **Ship & invoice** waits: "Preview ready — Ship & invoice waits: items taken off are still in the box (see below). The proforma can still be printed or emailed." The box **Waiting for the warehouse — SO-…** lists what is still in the box.
- Managers and above: when the warehouse has told you the items are out of the box, press **Confirm put back…** and write who checked the box and what was found (required).
- The invoice, the Ship Ready (proforma) and the printed sales order show under the line "Ordered 30 · removed at customer's request 5". A line taken off completely is listed at the end under **Removed at customer's request**.
- The order total counts ordered minus taken off.

**Undo**
- In **Taken off before shipping**, press **Undo** to put a take-off back on the order — only while its put back is still open, starting from the last take-off on that line. A preview comes first.
- Undo is refused when the warehouse already put the items back (make a new order instead), when another order has taken the stock, or when the warehouse undid the Finalize.

**Good to know**
- A line can be taken off more than once (2 today, 1 tomorrow).
- A combo comes off whole, on its combo line.
- Prices: a quantity discount that no longer applies goes away — the same as changing the quantity.
- The last item on an order cannot be taken off — undo the order in WMS, then cancel it.
- A web order with money taken in Shopify (card paid or authorized) cannot be taken off: ship it in full, then issue a credit note for the items taken off — the card refund goes out from the credit. A web order with nothing paid in Shopify (for example an asung.ca order on account) can be taken off; IMS marks it **Paid** in Shopify only after the Shopify order has been brought down.
- If the warehouse undoes the Finalize, the take-offs stay; the warehouse packs ordered minus taken off again.

**Example**
30 ordered and packed, the customer takes off 5 → the order and the invoice show 25, with "Ordered 30 · removed at customer's request 5" · the warehouse puts 5 back on the shelf · no credit note.

<a id="sales-change-ship-to"></a>
## Change the ship-to of a packed order
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: office -->

**What it is**
When the customer gives a new delivery address after the warehouse finalized the order, the office changes it in the **Ship & invoice** window, quotes and books the freight again, and replaces the label on the boxes.

**When you can change it**
- **Draft**: on the order itself, with **Ship to…** (see [Start a new sales order](#sales-new-order)).
- **Confirmed**, **Released to WMS**, **Working**: not here — wait until the warehouse finalizes the order.
- **Finalized**: here, in the **Ship & invoice** window.
- After **Ship & invoice**: no longer. "… the ship-to can no longer be changed".

**How**
1. Open the **Finalized** order and press **Ship & invoice…**.
2. If the order is booked with Freightcom, cancel the booking first: in **Freight**, press **Cancel booking** (Freight booking key — if you do not have it, ask someone who does). Until then **Change ship-to…** says "Cancel the Freightcom booking first."
3. On the **Ship to** line, press **Change ship-to…**.
4. Pick a **Saved address**, or type the new address in the fields.
5. **Change these orders too** lists the other finalized orders going to the same address — ticked in this window, or sharing this freight quote. They are ticked already. Usually leave them ticked.
6. **Add this address to the customer's saved addresses** is ticked for a new address (it unticks itself when you pick a saved one). Set **Residential**, **Tailgate** and **Inside delivery** for it if you know them.
7. Press **Save the new ship-to**. IMS shows "✓ Ship-to changed on …" and any warnings.
8. In **Freight**, press **Get freight quotes**, pick a rate, and **Book** — see [Freightcom — quote, book and label](04-wms.md#wms-freightcom).
9. Print the new label. Take it to the warehouse yourself, take the old label off the boxes and put the new one on. A cancelled label is caught when the carrier scans it at pickup.
10. Press **Preview**, then **Ship & invoice**.

**Example**
SO-99001 for Customer A is finalized and booked to Toronto. Customer A now wants it delivered to Calgary. Cancel the booking, change the ship-to, quote and book again, print the new label and replace the old one, then Ship & invoice. The tax changes from Ontario to Alberta by itself.

**Good to know**
- A new province or country picks the tax rule again: "The tax rule changed with the new ship-to … — the order totals follow the new rule. If a Ship Ready was already sent, send it again."
- The new address is added to the customer's addresses as an extra one — "the customer's default ship-to does not change." Change the default on the customer ([Find or add a customer](#sales-customers)).
- An order you untick in **Change these orders too** keeps the old address. "⚠ Taken off this invoice (old ship-to): … — ship it from its own Ship & invoice window." It gets its own invoice.
- The address on the Shopify order does not change.

**Watch out**
- A web order from aonebeauty.com was paid in Shopify. Its ship-to can change within the same province, but not to another province or country: "… was paid in Shopify … — its ship-to cannot move to another province or country".
- The freight quote is dropped when the address changes — "quote again after saving."

<a id="sales-pickup"></a>
## Pickup orders and tracking
<!-- screen: so.html · BUILD 2026-12-01 · so wl v4 -->
<!-- who: office, warehouse -->

**What it is**
An order shipped with the carrier **Pickup** waits for the customer. Its tag is **waiting for pickup** until they take it.

**Web orders — the customer chooses at checkout**
On asung.ca the customer picks **Delivery** at checkout: **Shipping**, **Pickup - Toronto** or **Pickup - Edmonton**. IMS follows that choice when it makes the sales order:
- **Shipping** — the warehouse comes from the ship-to address, as for any web order.
- **Pickup - Toronto** or **Pickup - Edmonton** — that warehouse, the carrier **Pickup**, and **PICKUP** in the shipping notes. The order is confirmed as usual; IMS does not stop it.
- If the customer is in another region than the branch they chose (for example a customer in Ontario picking up in Edmonton), the order is still confirmed as chosen, with a warning to check with the customer. Tax stays as IMS works it out from the customer's address.
- If the order came with no choice, IMS treats it as **Shipping** and adds a warning — read the customer's note.
- IMS reads the choice once, when it makes the sales order. Changes after that are made on the sales order.
The warnings and what to do are in [Web orders](#sales-web-orders).

**How — the customer took it**
1. Find the order. The list filter **Waiting for pickup** shows all of them.
2. Press **Picked up**.
3. IMS asks "Mark SO-99001 as picked up by the customer? … This cannot be undone here." Press OK. The tag becomes **picked up**.
- On a web order, Shopify is told too — no email to the customer.

**How — fix a carrier or tracking number**
1. On a shipped order sent by a carrier, press **More ▾** › **Fix tracking…**.
2. Change **Carrier** or **Tracking number** (several boxes: separate with commas).
3. Press **Preview**, then **Save**.
- On a web order, Shopify is updated too — no email to the customer.

**Watch out**
- **Pickup** and **Delivery** have no tracking number. The box is locked when you choose them.
- **Fix tracking…** changes the carrier name and the tracking numbers only. It cannot turn a carrier order into a pickup.

<a id="sales-print-email"></a>
## Print and email
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; so-invoices.html · BUILD 2026-11-27 · inv split v1 ; ims-doc.js · doc v7 ; customers.html · BUILD 2026-11-12 · cs v8e -->
<!-- who: office -->

**What it is**
Each document prints with the layout in use, or goes by email with its PDF attached.

| Document | Where | Buttons |
|---|---|---|
| Sales order | An open order with no invoice yet | **Print ▾** › **Order** · **More ▾** › **Email order…** |
| Ship Ready (PROFORMA) | Inside the **Ship & invoice** window, after **Preview** | **Ship Ready (proforma)** · **Email Ship Ready…** |
| Invoice | The **Ship & invoice** result, and **Sales Invoices** | **Print invoice** · **Email invoice…** in the result / **Print ▾** › **Invoice** · **Email to customer…** on **Sales Invoices** |
| Delivery receipt | **Sales Invoices** | **Print ▾** › **Delivery receipt** |
| Packing list | **Sales Invoices** (orders that ship by carrier or freight) | **Print ▾** › **Packing list** — and it rides on the invoice email (below) |

**How — print**
1. Open **Print ▾** and pick the document (in the **Ship & invoice** window and its result the buttons stand on their own). The document opens ready to print or to save as PDF.

**How — email**
1. Press the email button. The window shows who it is **From**, and **To**, **Subject** and **Message** filled in. **To** already holds every contact with **Include in email** ticked — on the bill-to customer and on the store the document is for (see [Find or add a customer](#sales-customers)).
2. **Contacts** (under **To**, when there are two or more): tick or untick who gets this email. "Tick who gets this email. This email only — contact settings stay as they are (change them in Customers)." You can also type an address in **To**. At most 10 recipients in one email.
3. **Attachments**: the PDF of this document is always attached. To add more, press **Attach files…** or drop files on the window (PDF, JPG, PNG, XLSX, CSV, DOCX · up to 10 MB each), or press **From IMS…** to pick documents and files of this customer — its head office and its own stores, not the other stores of the same head office. **From IMS…** has the tabs **Documents**, **Uploaded** and **Sent before**. Up to 10 extra files; the window shows how much room is left. Press **×** to take a file off. On an invoice that ships by carrier or freight, **Packing list (PDF)** is there too, already ticked — "made when the email is sent · untick to leave it out" (see **Packing list on the invoice email** below).
4. Change **Subject** and **Message** if you want.
5. When the document is for a store billed to another customer, the window says "This sends 2 emails — …": "Each starts with its own greeting line; the rest is the same. One address gets one email." If you change the greeting line, everyone gets the same message ("This sends 1 email — the greeting line was changed, so everyone gets the same message.").
6. Press **Send**. "The email goes out within a minute or two."

**Ship Ready**
- It shows what will ship and the money, before the invoice exists. Press **Preview** in the **Ship & invoice** window first — it prints exactly what the preview shows.
- One page set per invoice group. Nothing is saved when you print it.
- **Email Ship Ready…** works only when the preview makes one invoice: "One email carries one PDF — with more than one invoice, print the Ship Ready instead".

**Packing list on the invoice email**
The packing list shows each pallet and box of the invoice and what is in it. It is attached to the invoice email by itself when the invoice's orders ship by carrier or freight:
- Attached: the order's carrier is a courier or freight carrier, or it has no carrier but was packed on pallets or in boxes in WMS (or has a Freightcom booking).
- Not attached: pickup orders and **Delivery** orders — even when they were packed in WMS. Credit notes, sales orders and PROFORMAs never get one.
- It goes with automatic invoice emails and with emails sent by hand. By hand, **Packing list (PDF)** starts ticked in **Attachments**; untick it to send the invoice alone.
- The sheet: one per invoice, order by order. When the orders are for two or more stores it is laid out store by store; otherwise pallet by pallet and box by box. Orders packed with **Direct pack** are a plain list with no boxes. Goods of another customer on the same pallet show only as "Also contains goods for another customer".
- It is attached only while a packing-list layout is in use (see [Documents](07-settings.md#set-documents)). With none, the invoice goes alone and the email's history says "packing list not attached — no layout in use".
- If the packing list cannot be made, IMS tries again. On the third try the invoice goes alone, and the email's history on **Sales ▾** › **Emails** says "packing list failed — …" with the reason.
- In the email the invoice comes first, then the packing list.

**Print the packing list**
On **Sales Invoices**, press **Print ▾** › **Packing list**. It prints the same sheet the invoice email carries, with the layout in use. For an order that does not ship by carrier or freight, IMS says why (for example "Pickup order — no packing list is attached.") and nothing prints. Invoices from before IMS have no **Print ▾**.

**Attachment names**
The customer gets each document named by its kind and number:

| Document | Name in the email |
|---|---|
| Invoice | `Invoice 99001.pdf` |
| Packing list | `Packing list 99001.pdf` (the invoice number) |
| Credit note | `Credit note CR-99001.pdf` |
| Sales order | `Sales order SO-99001.pdf` |
| Ship Ready (PROFORMA) | `Proforma SO-99001.pdf` — the order numbers on that PDF; two orders read `Proforma SO-99001, SO-99002.pdf` |

- Documents picked with **From IMS…** get the same names when sent. The **From IMS…** list itself still shows the stored file name, and the window may show a name before " (2)" is added.
- If two attachments in one email would have the same name, the later document gets " (2)", " (3)" …. Files you uploaded keep their own name, and come first when names clash.
- Emails sent before this change keep the names they went out with.

**Service lines on the paper**
On the invoice, the Ship Ready and the delivery receipt, service lines (final-sale items, service-order lines) print apart from freight and surcharges:
- With products on the same invoice, they are in a table with a title under the products — **Final sale items**, **Services** or **Services & final sale**, by what is in them.
- An invoice with only services (for example Amazon prep) prints them in the main table with no title. There is no empty product table, and no freight table when there is no freight.
- The product quantity total ("Total · N lines") counts product lines only. The service table has its own line count and quantity.
- A note on a freight or service line prints once, even when the description already holds it.
- Duty surcharges stay with freight.
- The credit note and the sales order papers still print services in the freight table.

**Invoice note**
On **Sales Invoices**, press **Edit** next to **Note**. "Note on the document (customers see it)". It prints on the invoice. "Up to 2,000 characters. Leave it empty to remove the note."

**Automatic invoice emails**
When a customer's **Final invoice emails** is **automatic** (see [Find or add a customer](#sales-customers)), the invoice PDF is emailed when the invoice is issued. You can still send another one by hand.

**Good to know**
- The invoice's **Emails** section shows every email: when, to whom, status (**waiting to send**, **sent**, **failed** …) and who sent it — or "automatic".
- An email still waiting can be stopped with **Cancel**. A reason is required.
- Files you added but did not send are removed when you close the window. Once an email is sent, its files stay with it.
- A document sent as two emails shows both in the **Emails** section, marked **email 1 of 2** and **email 2 of 2** with the name it was addressed to.
- Automatic invoice emails follow the same rules: every contact with **Include in email**, and two emails for a store billed to another customer.
- Every document email is also listed on **Sales ▾** › **Emails** — see [Sent document emails](#sales-emails).
- On **Sales Orders**, next to the order number (in the list and on the order), a tag shows the last PROFORMA and invoice email: **proforma sent** · **invoice sent**, or **sending**, **failed**, **unknown** ("unknown — check the mail log"). Point at it to see when, to whom and by whom.
- The order's **Email** line shows the customer's main email (and the bill-to's, when it is another one). "— no email on file —" means there is none — add a contact in [Customers](#sales-customers).
- The delivery receipt is for local deliveries — the driver gets it signed. It is not emailed.

<a id="sales-emails"></a>
## Sent document emails
<!-- screen: so-emails.html · BUILD 2026-11-21 · em v1 -->
<!-- who: office -->

**What it is**
**Sales ▾** › **Emails** lists the document emails sent from IMS — invoices, PROFORMAs, sales orders and credit notes — newest first.

**When**
To check that a customer got a document, to find what was attached, or to deal with an email that did not go out.

**How**
1. Open **Sales ▾** › **Emails**.
2. Narrow the list: **Every status** (for example **Result unknown — needs a check**, **Failed**, **Making the PDF**, **Sent**), **Every document**, **All customers** ("Only one customer — the bill-to, or the store on the document"), **Order number (SO-…)** and the created dates. **Clear** shows everything again.
3. Click an email. You see who it went to, the message as the customer sees it (**Show plain text** for the text), the attachments with **Download**, and its history.
4. An email that needs a check shows the buttons you can use: **Close as sent** ("I found it in the ims@asung.ca Sent folder."), **Send again** ("It is not in the ims@asung.ca Sent folder.") or **Cancel** ("The customer does not need this email.").

**Good to know**
- **Result unknown**: "The send was cut off, so we do not know if it went out." Look in the ims@asung.ca Sent folder before you press a button.
- A document that went out as two emails (bill-to and store — see [Print and email](#sales-print-email)) shows as two rows, one per email.
- An invoice email that should carry a packing list but went without one says why in its history: "packing list not attached — no layout in use" or "packing list failed — …" (see [Print and email](#sales-print-email)).
- The order's History and the tag next to the order number count the two as one email.

<a id="sales-invoices"></a>
## Sales invoices
<!-- screen: so-invoices.html · BUILD 2026-11-27 · inv split v1 -->
<!-- who: office, accounting -->

**What it is**
**Sales ▾** › **Sales Invoices** lists every invoice. One invoice can hold several orders of the same bill-to. Invoice numbers look like `99001`.

**How to find an invoice**
1. Search by "Invoice · customer · SO number · reference".
2. Filter by state: **Open — still owed**, **Overdue**, **Open with no due date**, **Paid in full**, **Cancelled**, **Carried over (before IMS)**, **All** — and by issue date.
3. Click an invoice. You see **Bill to**, **Issued**, **Due**, **Currency**, **Orders** (click one to open it), the lines, **Payments**, **Credits applied** and **Emails**.

**Cancel invoice… — Managers and above**
Cancel only when the whole document is wrong. For part of it, make a credit note instead.
1. Press **More ▾** › **Cancel invoice…** (under the line).
2. IMS asks: "Cancel invoice 99001? Its orders go back to shipped and wait for a new invoice." Type the reason (required) and press OK.
3. The orders show **Invoice cancelled**. The goods stay shipped.

**When Cancel says no**
- "Invoice 99001 has payments — settle it with a credit note instead": a payment was taken on this invoice. Make a credit note instead of cancelling.
- "Invoice 99001 has credit note(s) CR-99001 — cancel those credit notes first"
- "… credit note allocation(s) applied by hand — detach them first"
Deposits and money on account that attached themselves when the invoice was issued are released by themselves and go back to the customer's account.

**Reissue… — Managers and above**
1. Open the cancelled invoice and press **Reissue…**.
2. IMS asks: "Issue a new invoice for SO-99001, dated today (Toronto)? Tax rates are taken as of today." Press OK.
3. The new invoice opens with a new number. Cancelled numbers are never used again.

**Good to know**
- "⚠ No due date — the order had no payment term. It is not counted as overdue."
- **Invoices from before IMS** carry the tag **before IMS**. They hold what the customer still owed when IMS started. The original invoice with its lines is in QuickBooks. It cannot be printed, emailed or cancelled here. Payments and credit notes attach to it as usual, and **Paid before IMS** shows what was settled before. For a return, use **Credit with a reference number…** (see [Credit notes](#sales-credits)).
- **↓ CSV** downloads the invoices that match the filters. **↓ Lines CSV** downloads their lines, one row per line.
- The wide list and **↓ CSV** split each invoice's total: **Products** (after order discounts) · **Freight & charges** (freight, other charges and services, after freight discounts) · **Surcharge** · **Before tax** · **Tax**. Before tax = products + freight & charges + surcharge. On screen the **Surcharge** column shows only when an invoice in the list has one; the CSV always has it. Invoices from before IMS show "carried over — no split".
- Service lines (final-sale items, service-order lines) show apart from freight — see [Shipping fees and other charges](#sales-charges).

<!-- SCREENSHOT: sales-invoices-1 · an invoice's detail with Orders, Payments, Credits applied and Emails -->

<a id="sales-payments"></a>
## Customer payments and deposits
<!-- screen: so-payments.html · BUILD 2026-11-21 · pay fix v1 ; so.html · BUILD 2026-12-01 · so wl v4 -->
<!-- who: accounting, office -->

**What it is**
A payment is money the customer gave us. IMS keeps where it went: to an invoice, held for an order, or on the customer's account.

**How — a deposit before the invoice**
1. On a draft order, press **More ▾** › **Take a deposit…**. On a confirmed or finalized order with no invoice yet, press **Take a payment…**.
2. "No invoice yet — the payment is recorded against this order and attaches itself when the invoice is issued."
3. Choose **Method**, type **Amount**, **Paid on**, **Reference** (card slip, cheque number …) and **Note** if needed.
4. **Account** can stay on "Default for this method and branch".
5. Press **Record payment**. The money is **Held for orders** until the invoice comes.

**How — pay an invoice**
1. On the order or on **Sales Invoices**, press **Take a payment…**. The window says "Applied to invoice 99001 · still owed …" and fills the amount.
2. Check the amount and press **Record payment**.

**How — money on account**
1. On **Sales ▾** › **Customer Payments**, press **+ Money on account**, pick the customer and fill the payment.
2. "It attaches itself to the next invoice they get — or open it here and attach it by hand."
3. To attach by hand: open the payment, press **Attach to invoices…**, press **Suggest (oldest first)** or type amounts, then **Attach**.

**Example**
Customer A pays $500.00 on account. The next invoice 99001 is $188.77. When it is issued, $188.77 attaches itself and $311.23 stays on account.

**Post-dated cheques**
- "A post-dated cheque: the date written on the cheque (up to a year ahead) · one cheque = one payment." Ten cheques for one order are ten payments, each with its own date.
- A payment dated after today shows **post-dated**. It counts as paid as soon as it is recorded.
- A refund's date (**Refunded on**) can only be today or earlier.

**Correct a payment — Managers and above**
Use it when the payment is real but something on it is wrong — the amount, method, date, reference, branch, account or note.
1. Open the payment on **Customer Payments** and press **More ▾** › **Correct payment…**. "Change only what is wrong. A new payment replaces this one (this one is voided with your reason) and goes back on the same invoices. QuickBooks gets the void and the new payment."
2. Change the wrong fields: **Method**, **Amount**, **Paid on**, **Reference**, **Branch**, **Account**, **Note**. **Branch** and **Account** start on "(current)". When you change the method, the account goes back to the default for the new method — pick one if it should be different.
3. Type the **Reason** (required — for example "it was an e-Transfer, not a cheque") and press **Correct payment**.
4. **Payment corrected** shows the new payment and, for each invoice, **Now** and **Was**. Press **Open the new payment**.
- A smaller amount leaves invoices owing again: "⚠ The new amount is smaller — still owed again: …". A bigger amount keeps the extra as money on account.
- The new payment shows **Corrected from**, the old one **Replaced by**.
- "A wrong customer or currency cannot be corrected — void it and record a new payment." Refunds have no **Correct payment…**.

**Managers and above**
- **Refund…** (on **Customer Payments**): "A refund first pays off credit notes owed to the customer, then money on account. It cannot be more than both together." Press **Record refund**.
- **Correct payment…** and **Void payment…** are in the payment's **More ▾** (see **Correct a payment** below).
- **Void payment…** (under the line): for a payment that should not be there at all. "Everything it paid or covered is released — nothing is deleted." A reason is required.
- **detach** on an invoice's payment line takes that payment off the invoice. The money goes back on account.

**Payment tags**
On the **Sales Orders** list each invoiced order shows **unpaid**, **partly paid**, **paid** or **overdue Nd** (N days late). The filter **Any payment** · **Unpaid** · **Partly paid** · **Overdue** · **Paid** finds them.

**Good to know**
- The **Customer Payments** filter: **Active**, **Not attached — money on account**, **Held for orders**, **Refunds**, **Voided**, **All**.
- A payment has no status to change. A mistake on a real payment is fixed with **Correct payment…**; a payment that should not be there is voided.
- Money the customer had with us before IMS shows with the method **Carried over (before IMS)**. It cannot be entered by hand and has no **Correct payment…** or **Void payment…**.
- **Web orders paid on invoice (Pay on Invoice):** record the payment in IMS only, like any other order. When all of the order's invoices are paid, IMS marks the Shopify order **Paid** by itself. Do not mark it paid in Shopify.

<a id="sales-credits"></a>
## Credit notes
<!-- screen: so-credits.html · BUILD 2026-11-25 · cr sr v1b ; so-invoices.html · BUILD 2026-11-27 · inv split v1 -->
<!-- who: accounting, office -->

**What it is**
A credit note gives money back to the customer for an invoice — for goods that come back, a price that was too high, freight, or a mistake. It can also put goods back in stock. Credit numbers look like `CR-99001`.

**How — Managers and above**
1. On **Sales Invoices**, open the invoice and press **More ▾** › **Raise a credit note…** (or **+ New credit note** on **Credit Notes** and search the invoice).
2. **Credit note**: choose the **Reason** — **Customer return**, **Damaged**, **Billing error**, **Price adjustment** or **Other** (Other needs a **Note**). Check **Credit date** and **Goods come back to** (the branch).
3. **Products**: type **Return** for each line. **Can return** shows how much is left to credit.
4. **Back to stock**: **to bin** puts the goods back. The bin box starts with "the bin the product sits in now (usual bin first)". Or choose **not restocked** (**Damaged**, **Not returned**, **Other**) to keep them out of stock.
5. **Freight and charges**: type the freight to give back, if any. Its discount comes back by itself. If the invoice has service lines (final-sale items or a service order), they are in their own table above it, titled **Services**, **Final sale items** or **Services & final sale**.
6. Press **Preview**, read the amounts and tax, then **Issue credit note**.

**Invoice carried over from before IMS**
An invoice with the tag **before IMS** has no IMS order, so there is no tax rule to follow. When you press **Raise a credit note…** on it, a **Tax rule** box appears ("— pick a tax rule").
- You must pick a rule. Without one the credit note is not issued.
- Until you pick, **Preview** works it out with the rule suggested from the customer's default ship-to. The credit note itself uses only the rule you pick.
- A credit with no tax takes a 0 percent rule. For a new sponsorship or goodwill credit, use **Sponsorship or goodwill credit** below instead.

**Price adjustment**
The customer keeps the goods and gets the difference back. In **Price adjustment — past sale price**, type **Qty to adjust** and **New unit price**. "No stock moves." Choose the reason **Price adjustment**.

**Restocking fee**
When the sale is more than 60 days old, IMS shows a notice and suggests a 20% fee. To charge it, tick **Charge a fee** (you can change the %) and choose the **Fee account** (revenue accounts only). It is never added by itself.
The same **Restocking fee** box is in **Credit with a reference number…** too. There the notice counts the 60 days from the **Invoice date** you type.

**Goods taken off before shipping**
No credit note any more — use **Take off…** before **Ship & invoice**: see [Take items off a packed order](#sales-take-off). A credit note is only for goods that have already shipped (returns, damage), or for a web order with money taken in Shopify that had to ship in full.

**A sale with no IMS invoice**
For an invoice from before IMS, press **Credit with a reference number…** in the new credit window.
1. Under **Old invoice**, type the **Invoice number** from the paper and press **Find**. "Find fills the lines, prices and tax from the sales history before IMS." If the number is on more than one old order, pick one.
2. Not in the history? IMS says so — or press **Enter by hand**. **Find** looks only at invoices from November 2025 to the switch to IMS; for an older invoice use **Enter by hand**. Pick the **Customer** and type the **Reference number** (required), **Invoice date**, and for each product the **Unit price paid**. The reference number is the number on the paper invoice if there is one. If there is no paper invoice (a sponsorship, for example), use a reference with letters in it. The invoice you want to reduce is not typed here — after you issue the credit, pick it with **Attach to invoices…**.
3. Read any ⚠ line — for example "Taxed at the old invoice's rate …" or "returning … but only … left on the old invoice".

**Sponsorship or goodwill credit**
Money you give a customer that is not for goods — a sponsorship, a goodwill gesture. It is made as a credit with a reference number, with one **Other adjustment** line.
1. In the new credit window press **Credit with a reference number…**, then **Enter by hand** (not **Find**).
2. **Customer**: the customer whose invoice the credit will reduce. For a store, pick that store — a credit attaches only to invoices of the store it was issued to.
3. **Reference number**: a number with letters in it, for example `YEP2026-SPONSOR`. A number with digits only gets mixed up with old invoice numbers. This is not the place for the number of the invoice you want to reduce.
4. Leave the product lines empty. Under **Other adjustment** fill all three: **Description**, **Amount** (before tax) and the account `_1150040036_` · Sponsorship Discounts. Without a description or account it stops with "An other line needs a description — nothing was saved" or "An other line needs account_id (no default) — nothing was saved".
5. ⚠ **Change the Tax rule to a 0 percent rule.** If you leave "Suggest from the customer's default ship-to", HST 13% is added and a 1,000 credit becomes 1,130. The 0 percent rules are **Zero-rated (Sale)**, **Exempt (Sale)** and **Out of Scope (Sale)** — always use the one of the three your bookkeeper chose.
6. Press **Preview**: the tax rule shows "picked by you", Tax 0.00 and **Credit total** = the amount. Then **Issue credit note**.
7. Open the credit and attach it to the invoice to reduce with **Attach to invoices…**. If you do not, it attaches itself to that store's next invoice.
- ⚠ Do not make it with **Raise a credit note…** on an ordinary IMS invoice — there the **Other adjustment** follows that invoice's tax rate.
- Do not make a non-stock "product" (a SKU such as SPONSOR) for this.

**Using the credit**
- Credits attach themselves to the customer's next invoice when it is issued.
- To attach by hand: open the credit, press **Attach to invoices…**, **Fill oldest first** or type amounts, then **Attach**.
- To pay it out as money: **Refund on Customer Payments →** (managers and above).
- A credit for a web order paid by card on Shopify goes back to the card instead — see **Refund to card (Shopify)** below. Its **More ▾** › **Refund another way (Customer Payments) →** is only for when Shopify cannot refund it (for example an order older than 60 days).

**Refund to card (Shopify) — Managers and above**
"The customer paid by card on Shopify, so the money goes back the same way." The credit shows a **Refund to card (Shopify)** card with how much can go back now.
1. Open the credit note and press **Refund to card (Shopify)…**.
2. Type the amount (up to what the window shows) and press OK.
3. IMS asks: "Send … back to the card through Shopify? … IMS sends it within about a minute and Shopify emails the customer. Once sent it cannot be taken back. Until then you can withdraw it here." Press OK. "Queued — IMS sends it to Shopify within about a minute".
4. The card lists the refund with its status: **Waiting to send**, **Sending to Shopify…**, **Refunded**, **Shopify refused**, **Not sent**, **Withdrawn**. Before it is sent, **withdraw** stops it; a failed one has **Retry** ("IMS first checks Shopify for this refund and only sends it if it is not there").
- "A refund is in progress — this credit cannot be attached or refunded another way until it finishes."
- "This credit is not used on the customer's next invoice automatically — it goes back to the card." The **Ship & invoice** preview says so too.
- **Refunded directly in Shopify already?** The card lists "Refunds made directly in Shopify for this customer's order". If one of them is the money for this credit note, press **this is the refund for this credit** on it. "Nothing is sent — IMS records that this money already went back to the card." **unlink** undoes the IMS record only (a reason is needed).
- ⚠ While such a refund is not linked, the card warns "This order already has a refund made directly in Shopify (below). If that is the money for this credit note, link it — do not send a new one, or the customer is refunded twice." — and **Refund to card (Shopify)…** is no longer blue.

**Managers and above**
- **More ▾** › **Cancel credit note…** (under the line): "Returned stock goes back out of the bins it came into. It must not be attached to anything first." A reason is required.
- **detach** takes a credit off an invoice.
- **Set tax rule…**: shows only on a credit note raised on an invoice carried over from before IMS without a tax rule (before 2026-11-14). The credit shows "⚠ No tax rule — … QuickBooks cannot take it until a tax rule is set. The amounts do not change." Press **Set tax rule…**, pick one of the 0 percent rules and press **Set tax rule**. The amounts do not change, and once set it cannot be changed here. Then on [QuickBooks — send invoices and credit notes](#sales-quickbooks) press **Retry** on that credit — its attachments follow by themselves.

**Good to know**
- Unit price and tax come from the invoice — you do not type them.
- On a credit raised from an IMS invoice, the **Other adjustment** line also uses that invoice's tax rate.
- A credit note cannot be tax only: "A tax-only credit note is not allowed — credit the invoice in full and issue a corrected invoice instead". If the tax was wrong, credit the whole invoice, issue a new one, and refund the difference.
- An invoice with an issued credit note cannot be cancelled — cancel the credit note first.
- **Print ▾** › **Credit note** and **Email to customer…** work like the invoice (see [Print and email](#sales-print-email)).

<!-- SCREENSHOT: sales-credits-1 · New credit note window: Products with Return and Back to stock, Restocking fee unticked -->

<a id="sales-quickbooks"></a>
## QuickBooks — send invoices and credit notes
<!-- screen: qbo-send.html · BUILD 2026-11-23 · qs due v1a -->
<!-- who: accounting -->

**What it is**
**Integrations ▾** › **QuickBooks** (the QuickBooks key (`qbo`) — view-only staff can open **Preview** but not send) is where the bookkeeper sends IMS invoices and credit notes to QuickBooks. "Invoices and credit notes issued in IMS wait here until you send them to QuickBooks." Documents issued from 2026-11-02 on come here by themselves. Invoices and credit notes are not sent until someone presses **Send**. Payments and credits applied to invoices go by themselves (see below).
QuickBooks must be connected first (an administrator does this in **Settings** › **QuickBooks**).

**How — one document**
1. Pick the filters: the status (**Waiting — not sent yet**, **Queued**, **Blocked**, **Failed**, **Result unknown**, **Sent**, **Skipped**, **All**), the kind (**Invoices and credit notes**, **Invoices only**, **Credit notes only**, **Cancellations (void)**, **Payments**, **Credits applied to invoices**, **Carried-over money (before the cut-over)**, **Refunds**, **Cost of goods — daily journal**, **Supplier bills and credits**, **Supplier payments**, **Supplier deposits**, **Customers and items**, **Everything**), and dates. Search by "Invoice · credit number · customer".
   Search works with any number of letters, even one or two. A change to a document's number or name is found by search from the next morning (rarely up to two weeks later) — the row itself always shows the current name.
2. Press **Preview** on a row. You see exactly what will be written: customer, lines, tax, totals, memo — and what is "Created in QuickBooks first, in the same send" (a customer or item QuickBooks does not have yet).
3. If it looks right, press **Send to QuickBooks** (or **Send** on the row).
4. The row turns **Sent**.

**How — several at once**
Tick the rows (or **Select all on this page**) and press **Send selected**. IMS asks "Send 5 documents to QuickBooks now?" and sends up to 10 at a time.

**Payments and credits applied — they go by themselves**
- **Payments**: every customer payment recorded in IMS (rows **Payment** and **Void payment**). IMS sends them to QuickBooks every 5 minutes on its own. **Preview** shows the date, customer, amount, method, deposit account and the invoices it pays.
- **Credits applied to invoices**: when a credit note is applied to an invoice in IMS, IMS writes a $0.00 payment in QuickBooks that ties the credit note to that invoice (rows **Credit applied**; taking it off again makes **Undo credit applied**). These go every 5 minutes on their own too. **Preview** shows the store, the credit note, the invoice and the amount applied.
- A payment or a credit applied waits as **Blocked** until its invoice has been sent to QuickBooks. Send the invoice and the payment follows within a few minutes.
- A payment or a credit applied on an invoice carried over from the previous system shows **Failed** — "Invoice 99001 was carried over from the previous system and has no QuickBooks match yet". Leave it; it is sent once that invoice is matched in QuickBooks.
- You can still **Preview**, **Send**, **Retry** or **Skip** these rows by hand. **Skip** needs a reason. IMS also skips a payment by itself when it was cancelled or fully taken off its invoices before it was sent.

**Refunds — they go by themselves too**
- A refund that pays out a credit note goes to QuickBooks as two rows: **Refund** (an expense paid from the account the money left, with a line on Accounts Receivable for the customer) and **Refund linked to credit** (a $0.00 payment that ties the refund to the credit note). They go every 5 minutes on their own. "It goes only after its Refund is in QuickBooks — send the Refund first, or pick both together."
- Cancelling the refund in IMS makes **Undo refund link** and **Void refund**: "Voids the 0.00 linking payment first — the credit note opens again." Then IMS reads the refund in QuickBooks and sets every line to 0.00.
- A refund that also pays out money on account (not only credit notes) shows **Failed** and is not sent, not even in part. IMS will not send these (they are rare, for example giving back an overpayment): enter the refund in QuickBooks by hand, then **Skip** the row with the note "entered by hand in QuickBooks".
- Refunds paid before go-live (10/30) are already in QuickBooks and have no row. If one of them is cancelled in IMS, the **Void refund** row fails — void it in QuickBooks yourself, then **Skip** the row.
- A refund recorded late for a payment from before go-live fails with "check QuickBooks, then Retry or Skip".
- **Carried-over money (before the cut-over)** shows the rows for money a customer paid before go-live that IMS applies to a new invoice (see below).

**Supplier bills, credits and payments**
- The kinds **Supplier bills and credits** (rows **Supplier**, **Supplier bill**, **Supplier credit**, **Delete bill by hand**, **Bill due date**) and **Supplier payments** (rows **Supplier payment**, **Void supplier payment**) hold what IMS sends for suppliers. None of them go by themselves — press **Preview**, then **Send**.
- **Bill due date**: made when the due date of a supplier invoice or charge that is already in QuickBooks is changed in IMS (see [Change the due date](02-purchasing.md#purch-invoice)). **Preview** says "Change the due date only." — "No amount, line or tax is sent." Press **Send**. "if QuickBooks then reports a different total, line count or tax, the job is marked to check that bill in QuickBooks."
- **Preview** of a supplier payment shows the supplier, how it was paid, the account the money left, whether a cheque is printed, the A/P account, the amount, the exchange rate and the bills it pays. QuickBooks accounts, suppliers and A/P show as QuickBooks numbers (#).
- A supplier payment in USD needs its exchange rate first (CAD per 1 USD — the MTFX rate of the day the money was bought). Type it on the payment in **Purchasing ▾** › **Supplier Payments** (see [Pay suppliers](02-purchasing.md#purch-payments)); the row is sent again after that. Do not copy the bill's rate: the bill keeps the invoice rate and QuickBooks books the difference as exchange gain or loss.
- A payment with an early-payment discount goes in one **Send**: the discount is created in QuickBooks first as a supplier credit (row **Early-pay discount credit**) and applied in the same payment. The payment **Preview** shows it as a **discount credit** line ("created first, in the same send") and the totals **Bills**, **Early-pay discount** and **Paid**.
- A payment IMS cannot copy to QuickBooks as it is fails with "Enter this payment in QuickBooks by hand, then press Skip on this job": a discount with a tax part, a discount on an invoice that has tax, a discount on a charge, a supplier credit on the invoice (draft or confirmed), lines that do not add up to the payment, or a document from before the QuickBooks start date. Fix it in IMS, or enter it in QuickBooks by hand and **Skip** the row.
- If a discount already in QuickBooks is changed or removed in IMS, a row **Delete discount credit by hand** appears. Delete that supplier credit in QuickBooks, then press **Skip** on the row.
- If the bill was already paid by hand in QuickBooks, sending fails: "QuickBooks shows only … open on bill …". Delete the hand payment in QuickBooks and press **Retry**, or keep it and **Skip** the IMS row.
- An account with no type or currency on file fails with "Settings → QuickBooks matching → Refresh list (accounts), then retry".
- The kind **Supplier deposits** holds the rows **Supplier deposit**, **Void supplier deposit**, **Deposit applied to bill** and **Undo deposit applied** (see [Supplier deposits](02-purchasing.md#purch-deposits)). They do not go by themselves either.
  - **Supplier deposit**: an expense from the account the money left to Supplier Deposits, numbered `DEP-00001`. **Preview** shows the reference, date, supplier, account, amount and rate. Before it writes, IMS checks the supplier's currency in QuickBooks, and stops if QuickBooks already has an expense to that supplier for the same amount around that date that IMS did not send — "so the deposit is not recorded twice". Then match the bank-feed line to this expense.
  - **Deposit applied to bill**: a 0.00 bill payment — "no money moves; the deposit credit pays the bill". The deposit's supplier credit (row **Deposit credit (from Supplier Deposits)**, number `DEP-00001-1`) is "created first, in the same send", so one **Send** is enough. The bill must be in QuickBooks first.
  - Undoing an application in IMS makes **Undo deposit applied** (voids the 0.00 bill payment — the bill and the deposit credit open again), then **Delete deposit credit by hand**: IMS never deletes in QuickBooks. Open that supplier credit in QuickBooks, delete it, then press **Skip** on the row with the note "deleted in QuickBooks". Do it in this order — deleting the credit first leaves an empty 0.00 bill payment, and IMS then asks you to void it by hand.
  - A deposit marked **Already in QuickBooks** has no **Supplier deposit** row; its applications are sent as usual.
- **Bank feed (bookkeeper)**: do not categorise the bank line first. Send the payment from IMS. When the bank line's match turns into the **Bill Payment**, press **Match** (several at once: **Batch actions** › **Accept Selected**). If QuickBooks offers the open **Bill** as the match, do not press it — that makes a second payment. Do not use a bank rule that adds to the books automatically.

**Hide skipped rows**
- Rows you skipped on purpose (for example refunds already entered in QuickBooks before IMS) can be put away so they do not crowd the list.
- Choose the status **Skipped**, tick the rows and press **Hide selected** (or **Hide** on one row). They become **Hidden — skipped and put away**. Only skipped rows can be hidden.
- **Show hidden (n)** opens the **Hidden** list. There, tick rows and press **Unhide selected** (or **Unhide** on one row). Each hidden row shows who hid it and when.
- **Retry** on a hidden row un-hides it as well.

**When a row is not sent**
- **Blocked** — it waits for something else first, for example a credit note waits until its invoice is in QuickBooks. "Waiting:" tells you what.
- **Failed** — read **Why · result**. Fix the cause (for example link an account to a QuickBooks item in **Settings** › **QuickBooks matching**), then press **Retry**. A reason is required.
- **Result unknown** — IMS could not tell if QuickBooks took it. Look in QuickBooks first that it is not already there, then **Retry** (or **Skip**).
- **Skip** — "Do not send this one to QuickBooks". A reason is required, for example "entered by hand in QuickBooks". A skipped row can be put back with **Retry**.
- **Same name in QuickBooks** — a customer send fails with "QuickBooks already has a customer, supplier or employee named … — if it is the same customer, link them under Settings → QuickBooks matching; if it is a different person, give IMS customer … a Display name in Customers, then Retry". (A) Same person: link them in **Settings** › **QuickBooks matching**. (B) A different person: give the IMS customer a **Display name** (for example add the city), then **Retry**. Do not link two customers only because the names match — check that the email, phone or address is really the same (two empty emails are not "the same").

**Example**
Invoice 99001 → **Preview** shows the item for CB-99001 will be created first → **Send to QuickBooks** → the row shows **Sent**.

**Watch out**
- "Do not enter these documents in QuickBooks by hand — they would be there twice."
- Do not change an IMS invoice in QuickBooks after it is sent. Card fees and payments are entered in IMS too.
- Do not enter payments in QuickBooks by hand, and do not apply credit notes to invoices in QuickBooks by hand. IMS sends every payment and every credit applied that is recorded in IMS — a payment typed in QuickBooks as well would be there twice.
- A credit note for an invoice that was skipped or never queued fails with "Invoice 99001 was skipped — skip this credit note too, or retry the invoice first" or "Invoice 99001 has no QuickBooks job — send the invoice first".
- Cancelling an invoice or credit note that is already in QuickBooks adds a **Cancellations (void)** row. Send it like the others. If QuickBooks refuses to void a credit note, the row fails — void it in QuickBooks yourself.
- Several tracking numbers on one invoice: QuickBooks takes only 31 characters in the tracking box. IMS puts the first tracking number there and all of them in the invoice message as "Tracking: …" (one line per order). The customer sees this message.
- After you fix a failed invoice and press **Retry**, it goes back to **Queued** — press **Send** to send it.
- A payment from a head office on a store's invoice fails with "TxnID Cannot Be Linked" when the store is not a sub-customer of the head office in QuickBooks (Bill with parent). Set the sub-customer in QuickBooks, then **Retry**.
- "QuickBooks total differs from IMS" means QuickBooks worked out a different total. The document is in QuickBooks — check it there.
- Restocking fees and other account lines on credit notes need their account linked to a QuickBooks item once, in **Settings** › **QuickBooks matching** (**Freight, discount & account lines**).
- Credit a customer had on account before go-live (carried-over credit) that pays a new invoice is sent to QuickBooks by IMS: a credit memo "OC-99001-1" plus a $0.00 payment. Do not enter a journal entry for it by hand. If one was entered, **Delete** it in QuickBooks (not Reverse), check the invoice balance, then press **Retry** on the IMS row and write what you did in the note.
- Refunds are recorded in IMS only. Do not enter them in QuickBooks by hand. IMS sends the part that pays out credit notes (see **Refunds** above). A refund from money on account fails and is not sent: enter it in QuickBooks by hand, then **Skip** the IMS row with the note "entered by hand in QuickBooks".
- When QuickBooks and IMS disagree, compare the customer's balance first: the customer's open balance in QuickBooks should equal **Available** in IMS. Then look at the transaction list and the audit history in QuickBooks.

<!-- SCREENSHOT: sales-quickbooks-1 · QuickBooks list with Waiting filter, a Preview window with Send to QuickBooks -->

<a id="sales-quickbooks-cost"></a>
## QuickBooks — cost of goods (daily journal)
<!-- screen: qbo-send.html · BUILD 2026-11-09 · qs cost v1a -->
<!-- who: accounting -->

**What it is**
In **Integrations ▾** › **QuickBooks**, the type **Cost of goods — daily journal** shows the **Cost days** card. "One journal entry per warehouse per day: cost of goods sold (#58) against inventory (#59), one line per sales order, adjustment, credit or transfer." IMS builds the sheets every night at 03:00 (Toronto). For now you queue and send them by hand, oldest first — "a sheet waits until the one before it is in QuickBooks." The sheet number looks like COGS-20261102-TOR.

**How — send a cost day**
1. Pick the type **Cost of goods — daily journal**. The **Cost days** card opens under the filters.
2. In **Sheets**, press **Preview** on a sheet. You see the journal lines (account, customer, debit, credit), **By document** (counted now, sent before, this sheet), **Held back on this day** and **Left out on purpose**. "The lines are fixed again at the moment it is sent — anything recorded later goes on the next sheet."
3. Press **Queue** on the oldest sheet of a warehouse (only that sheet has the button), or **Queue all ready sheets** to queue every built sheet, oldest first.
4. In the list below, the row **Cost day** appears. Press **Preview**, then **Send**. The sheet turns **sent** and shows the QuickBooks number.
5. **Build sheets now** builds missing sheets up to yesterday at once (the nightly run does this too).

**Held back**
- An inventory adjustment over the limit ("Adjustment limit: … per adjustment") is not sent until you decide: **Send** (it goes on the next cost day) or **Never** (for example a write-off the accountant handles at year-end). A reason is required. **Undo** removes the decision.
- Receipts and supplier cost changes are held too — "they open with the supplier bill round — nothing to do here."

**When a sheet is not sent**
- **on hold** — "Cost days are on hold." The cost layers were rebuilt after some sheets were prepared. Nothing more is sent until it is checked and released (**Review the rebuild** → **Release**). Ask the IMS administrator.
- **result unknown** — IMS sent the sheet but did not hear back. IMS first looks in QuickBooks itself: if there is one journal entry with the same number and the same debits, the sheet is marked sent. If the amounts differ, it stays **result unknown** and says so. Then press **Resolve**: "It is in QuickBooks — journal entry Id …" or "It is not in QuickBooks — send it again". Say what you checked.
- **failed** — read the note, for example "queue the earlier sheet first".
- A cost day waits as **Blocked** when one of its sales orders has a customer that is not in QuickBooks yet. Pressing **Send** on the cost day creates that customer first.
- **empty** — nothing to send for that day.

**Watch out**
- Do not enter cost-of-goods journal entries in QuickBooks by hand — they would be there twice. QuickBooks accepts the same journal number twice, so IMS checks before it sends.
- Do not delete or change a cost-day journal entry in QuickBooks. If two entries with the same number are there, keep one, then **Resolve** the sheet in IMS.
- "Opening-cost corrections and the trucks carried over from before the cut-over are never sent."

<!-- SCREENSHOT: sales-quickbooks-cost-1 · Cost days card with Sheets, Queue and Held back; Cost day preview window -->

<a id="sales-freightcom"></a>
## Freightcom — shipment board
<!-- screen: freightcom.html · BUILD 2026-11-10 · fcb v1 -->
<!-- who: office, warehouse, accounting -->

**What it is**
**Integrations ▾** › **Freightcom** lists every shipment booked with Freightcom from IMS: picked up, on the way, delivered, problems, and — for staff allowed to see money — what Freightcom billed and how much credit is left.

**Who sees what**
- The list: staff who can see sales or fulfillment, or who can book freight. Only the warehouses you work in.
- Amounts, billing and credit: staff with the freight booking key or purchasing (write). Purchasing view-only does not see money.

**How**
1. At the top, each Freightcom account (Toronto, Edmonton) shows the credit left of its limit, how much is used, and the invoices still to pay. "Pay on the Freightcom site." — IMS only shows it; payment is made on the Freightcom site with the card on file.
2. Pick a tab: **All**, **On the way**, **Needs a look**, **Delivered**, **Cancelled**. Search by order number, customer, tracking or transaction number. Shipments still on the way are always listed, whatever the dates.
3. Click a row to open it: tracking events (newest first), the quote against what Freightcom billed, **Check status** and, when needed, **Mark cancelled in IMS**.

**Marks on a row**
- **Late** — not delivered a day after the expected date (pickup day + the carrier's transit days, weekends skipped — public holidays are not counted).
- **Exception** — Freightcom gave a status IMS does not know.
- **Cancelled on Freightcom** — cancelled on the Freightcom site; IMS still shows it booked until someone presses **Mark cancelled in IMS**.
- **Pickup not scheduled** — see [Ship & invoice](#sales-ship-invoice).
- **Extra charge** — Freightcom billed more than the quote, before tax (for example an inside delivery fee nobody asked for). The charge names are Freightcom's own.
- **Billed after cancel** — "Cancelled in IMS, but Freightcom billed it — ask Freightcom for a credit."

**Good to know**
- IMS reads each shipment's status by itself every 3 hours (every hour when it is out for delivery) and stops when a shipment is finished, or 30 days after booking. Billing and credit are read four times a day.
- Shipments booked by hand on the Freightcom site are not in this list.

<!-- SCREENSHOT: sales-freightcom-1 · Freightcom board with the account cards and the Needs a look tab -->

<a id="sales-web-orders"></a>
## Web orders
<!-- screen: shopify-orders.html · BUILD 2026-12-10 · wo stg v1 · dk1 ; so.html · BUILD 2026-12-10 · so stg v1 · dk2 -->
<!-- who: office -->

**What it is**
Orders from the web shop come in by themselves. Within a minute IMS makes a sales order from each one. **Sales ▾** › **Web Orders** shows what came in and what needs a person.

**Status**

| Status | Meaning |
|---|---|
| Waiting | "Ready — the system makes the sales order within a minute" |
| Needs review | "The system stopped — pick what it could not decide" |
| Done | "Sales order made" |
| Error | "The system could not make the sales order" |
| Cancelled | "Cancelled in Shopify" |

**How — Needs review**
1. Filter **Needs review** and open the order.
2. Customer: press the right customer, or **Pick the customer…** / **Another customer…** to search. "The next orders from this Shopify customer will go to this customer by themselves."
3. Lines: "Type the right SKU, or tick leave out. The order is made without left-out lines." Press **Save line choices**.
4. The order goes back to **Waiting**, and the sales order is made within a minute.
- Managers and above with the `shopify` key at write: **Process waiting now** does it at once instead of waiting.

**Needs review — a customer that looks alike**
Before IMS makes a new customer from a web order, it looks for customers that may be the same person. If one has the same phone, the same name, or a similar name in the same city or the same first three characters of the postal code, IMS does not make the new customer and stops the order: "… existing customer(s) look like "…" (same phone, same name, or a similar name nearby) — pick the customer, or create it as a new customer".
1. Each look-alike is a button with why it matched — "same phone", "same name" or "similar name nearby". If it is the same person, press it. The next orders from this Shopify customer go to that customer by themselves.
2. A look-alike marked **inactive** cannot be picked: "Inactive customer — turn it on in Customers first, then pick it here". Turn it on in **Customers**, then come back and pick it.
3. **Another customer…** searches all customers.
4. If it is really a new person, press **Create as new customer…**. The window shows the Shopify name, email, phone, city and postal code, and the customers that looked alike. "Your name is kept on the order as the person who confirmed this." Press **Create new customer** — the order goes on as usual.
- While a web order is stopped (Waiting, Needs review or Error, with no sales order yet), its quantity is kept off the stock the web shop shows, so it cannot be sold twice. When the sales order is made, the order's own reservation takes over.


**Needs review — the same email at the other web shop**
IMS matches a web order's email only with customers on that web shop's side: aonebeauty.com orders with **AONE** customers, asung.ca orders with customers on any other price tier. If the email belongs only to a customer on the other shop's side, IMS does not use that customer and stops the order: "… customer(s) on the other store's price tier use the email … — attach this order to one of them, or create a new customer for this store".
1. The card lists the customers with that email first, marked "same email, other store" with their price tier, then any customers that look alike. A customer already linked to someone on the other shop also shows "linked to … on the other store" (see [Find or add a customer](#sales-customers)).
2. Ask: may this order use that customer's prices, discounts and payment terms? Most often not — a person who buys on both web shops has one customer for each shop, even with the same email. That is normal.
3. For a separate customer for this shop, press **Create as new customer…**. The window shows the price tier the new customer gets: "Use this when this person needs a separate customer for this store — the customer with the same email belongs to the other store."
   - Under "Is this the same person as the other store's customer?" **No — not the same person** is chosen at the start. If it is the same person, choose **Same person as** *name* (*tier*) **— make a separate customer for this store and link the two**. "Linking only marks them as the same person — prices, balances and payment terms stay separate."
   - Press **Create new customer**. When you linked them, IMS says "New customer made and linked to … on the other store." The link shows on both customers under **Other store**.
4. Only if that customer really should take this shop's orders, press it. The window warns: "This customer is on the other store's price tier. All later orders from this Shopify account will go to this customer too — its prices, discounts and payment terms."
- **Another customer…** searches all customers.

**Warnings**
A web order or its sales order can carry warnings. The warning says what to do. When it is done, press **Mark checked**. **Reopen** opens it again. Ones you will often see:
- "Discount differs from IMS rules" · "List price differs from IMS" — the Shopify price is kept.
- "Freight not added (decided at shipping)" — add it at **Ship & invoice**.
- "Not confirmed — needs a fix on the sales order"
- "Cancelled in Shopify — check the sales order"
- "Refunded in Shopify — make a credit note in IMS if needed"
- "Paid in Shopify, but IMS will not ship part of it — refund that part in Shopify" — a note is needed to mark it checked.
- "Pickup order — no province for tax; pick a tax rule on the sales order"
- "Changed in Shopify after the sales order was made"
- "Customer had overdue invoices when the order came in — the order was not stopped; ask about payment"

Shipping and tax sent to Shopify:
- "Shipping was not sent to Shopify after 5 tries — check the order in Shopify" — if the small line under it says "last error: not linked: …" and ends "— do not fulfill it again in Shopify · ask IT", **do not fulfill it in Shopify**. Shopify already has a fulfillment IMS could not safely link to this sales order (for example the same tracking at another branch). Fulfilling again makes a double shipment. Ask IT.
- "Split order tax differs from Shopify" — the web order was split into more than one sales order, and the tax on their invoices differs from the Shopify order tax by more than 0.05 (the line shows the IMS tax, the Shopify tax and the sales order). IMS did not fix it on the invoice. Ask IT.

Delivery and pickup (see [Pickup orders and tracking](#sales-pickup)):
- "No delivery choice from checkout — handled as Shipping; check the order note" — the order came without a delivery choice, so IMS treated it as shipping. Read the customer's note; if they want to pick up, change the warehouse and carrier on the sales order.
- "Pickup branch differs from the customer's region — order confirmed as chosen; check with the customer" — for example a customer in Ontario chose **Pickup - Edmonton**. Ask the customer. If it is right, press **Mark checked**. If they chose it by mistake: **Unconfirm** → **Change warehouse** → **Confirm**.
- "Pickup order held for review — not confirmed; check branch, ship-to and tax, then Confirm" — a pickup order from Shopify that does not fit: the pickup branch is not the customer's region, the customer's province is not known, it also has a shipping address, or it disagrees with the delivery choice. The sales order stays a draft. Fix the branch, ship-to and tax on the sales order, press **Confirm**, then **Mark checked**.
- "Pickup order — the web pickup carrier is not set or is switched off; carrier left empty" — pick the carrier **Pickup** on the sales order, and tell your manager.
- "Cart delivery choice differs from the order note — IMS used the cart choice" — read the note; if the customer meant the other choice, change the warehouse and carrier on the sales order.

Cancelling (see [Cancel an order](#sales-cancel)):
- "Cancelled in IMS — Shopify order still open because money was taken; settle the money first"
- "Not cancelled in Shopify — IMS cancelled this order but could not cancel it in Shopify; cancel it there by hand" — this is the one case where you cancel in Shopify yourself.
- "Not received from Shopify — IMS could not read this order, so what IMS shows may be out of date; ask IT"

Business (B2B) orders — orders placed by a company account with its own catalog prices:
- "Price differs from the IMS catalog price — the Shopify price was kept; check this line"
- "Customer's own IMS price is lower than the catalog price — the lower IMS price was used" — nothing to do; it is there so you know.
- "B2B order — IMS could not tell which catalog this customer is on; prices were checked the old way"
- "Order from an account that is not a company — prices are not the company catalog; check prices, then Confirm" — the sales order stays a draft until you check the prices and press **Confirm**.

**On the sales order**
A web order's sales order has the tag **Shopify** and a card with the Shopify details, including **Paid in Shopify**.

**Watch out**
- The web order itself is not edited here. Make changes on the sales order.
- The Shopify discount is kept on the lines.

<a id="sales-web-order-changes"></a>
## Changing a web order
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; shopify-orders.html · BUILD 2026-11-01 · wo v4f -->
<!-- who: office, sales -->

**What it is**
As a rule a web order is not changed: it is cancelled and placed again, or the customer places a second order. When a change is needed anyway, these are the rules. The short version: make it smaller in IMS; for more, a new web order.

**Changes made in Shopify do not come down**
- Once the sales order exists, a change made in Shopify (a line added, a quantity changed, a line taken off) does not reach IMS. The sales order stays as it was and the web order shows "Changed in Shopify after the sales order was made". Make the change on the sales order instead.
- The one exception is a cancellation in Shopify. When nothing on the sales order was touched and it is still a draft or confirmed, IMS cancels it by itself. Otherwise you get "Cancelled in Shopify — check the sales order" and cancel it yourself.

**Making the order smaller — do it in IMS**
- Lower the quantity or take the line off the sales order. When the order is closed, IMS takes it off the Shopify order too. Shopify sends the customer no e-mail for this.
- Once staff changed the sales order, a later cancellation in Shopify is no longer automatic. Check the sales order yourself.

**Adding to the order — a new web order, then Merge**
- Raising a quantity in IMS does not raise it in Shopify. Shopify ships at most what the customer ordered there; the rest is shipped by IMS only.
- A product added in IMS does not go into the Shopify order and is not part of the Shopify shipment.
- When the customer wants more, ask for a new web order. IMS makes a new sales order from it. If both orders are for the same customer and both are still open, **Merge** them ([Divide or merge orders](#sales-divide-merge)). Shipping still follows each original Shopify order.

**After Release**
- An order already released to the warehouse is taken back with **Recall from WMS** first ([Take an order back](#sales-undo)). While the warehouse is picking it, the button is grey — ask the warehouse manager to send it back first.
- Recall from WMS, change, Release to WMS again changes IMS only. Shopify follows the rules above.

**Example**
Customer A ordered 10 of SKU-99001 on the web shop and now wants 6. Open SO-99001, set the line to 6, and ship. The Shopify order drops to 6 when the order closes. Customer A then wants 2 more of SKU-99002: a new web order comes in as SO-99002; if SO-99001 is still open, merge the two.

**Watch out**
- Do not add the extra items to the original sales order by hand. They would ship from IMS without being in the Shopify order.
- The Shopify discount stays on the web lines; a quantity change keeps the same discount.
- Money back on a web order paid by card goes from a credit note with **Refund to card (Shopify)…** — see [Credit notes](#sales-credits).

<a id="sales-shopify-accounts"></a>
## Shopify Accounts
<!-- screen: shopify-accounts.html · BUILD 2026-12-07 · sa v5 ; ims-auth.js · BUILD nav v33 -->
<!-- who: office, sales, manager -->

**What it is**
IMS gives each wholesale customer a company on the asung.ca Shopify shop, so their login sees their prices. **Sales ▾** › **Shopify Accounts** shows what this company sync could not settle by itself, and the wholesale applications sent from the website. It has two tabs, each with the number still to do: **Accounts to sort** and **Applications**.

**Who**
People with the `sales` key see it. Linking, creating, setting aside, approving and rejecting need `sales` at write. Changing a price tier or reactivating a customer is done by managers in **Customers** — the screen then says "Manager needed".

**Accounts to sort**
The line on top counts the rows: "… to sort", how many are set aside, and the ones left out by rule and only counted (staff accounts, accounts without the wholesale tag). "Sort every row before the B2B switch-over — then each wholesale customer on Shopify has a company and keeps seeing prices."
1. Filter by **Reason**, or search **Name · email**. **Show set aside** adds the rows set aside. **Clear** resets the filters.
2. Press a row. The top of the detail says what to do, then the customer or Shopify account, and the customers to choose from.
3. Do what the reason asks:

| Reason | What to do |
|---|---|
| Email on several customers | Pick the one main customer this login orders for — **Link to this customer…**. For a chain the head office is listed first. |
| Email on an inactive customer | Managers: reactivate the customer in **Customers**. Or link the account to another active customer. |
| Looks like an existing customer | See below. |
| Account has no email · Account has no name · Customer could not be made | **Link to a customer…** and search. A sign-up with no name is tried again when the name is filled in on Shopify. |
| Not on a wholesale tier | Managers: change the price tier in **Customers** if they are wholesale. If not, set the row aside. |
| Address incomplete · No address · Province not recognised · Country not recognised | Fix the address in **Customers** (for example ON, AB, QC). |
| Customer inactive | Managers: reactivate it in **Customers** if they still buy. |
| Payment term not matched · No catalog for the tier · No market for the tier | Ask IT. |

4. When you link, the window says who the account belongs to: "At the switch-over this account orders for that customer — that customer's prices and payment terms." Press **Link**. The row leaves the list.

**Looks like an existing customer**
IMS was about to make a new customer from a sign-up, but it looks like a customer already in IMS. Each candidate shows why: "same phone", "same name", "similar name nearby", "same postal code" or "same email, other store".
- If it is the same customer, press **Same customer — link…**.
- "same email, other store" with the tier **AONE** means that customer belongs to aonebeauty.com. A wholesale sign-up is a separate customer — do not link it to that customer.
- If it is a new business, press **It is a new business — create as new customer…**, then **Create as new**. "The next company sync makes a new IMS customer (Wholesale · 0 %) from it."

**Set aside and undo**
- **Set aside…** — "nothing changes for this account; the row leaves the list and no Shopify company is made". **Why** is optional. With **Show set aside** on, **Bring back…** puts the row back while its reason still holds.
- **Undo a link…** — for a link made by mistake. Paste the Shopify customer link (or its number), press **Check**, then **Undo the link**. "Only a link made by staff can be undone, and only before the account is added to a company in Shopify."

**Applications**
Wholesale applications sent with the form on the website. The line on top says "… to decide", how many to check first, and "Read from Shopify every 10 minutes · last …".

| Status | Meaning |
|---|---|
| Waiting | A new application. Approve it — as a new customer or connected to a customer already in IMS — or reject it. |
| Check first | It looks like a customer already in IMS, or its company has more than one location. Look at the customers shown before you decide. |
| Approved | The IMS customer is made or connected, and its Shopify company carries the IMS details. The login gets prices once the company is fully connected at the switch-over. |
| Rejected — deleting soon | The company is deleted from Shopify 10 to 20 minutes after the rejection. Until then the rejection can be undone. |
| Rejected | Rejected and deleted from Shopify. If the business applies again, a new application appears. |
| Gone from Shopify | Someone deleted the company in Shopify before anyone decided. |

1. Choose a status (**Waiting (to decide)** when the tab opens), or search **Company · contact · email**. Press an application.
2. Under **Decide**: **Approve as a new customer…**, **Connect to an existing customer…** or **Reject…**. Under **Customers in IMS that look alike**, **Same customer — connect…** connects it to that customer.
3. **Approve as a new customer…** — correct anything wrong in the fields first ("IMS is the master, so the corrected values go to Shopify"), press **Check**, then **Approve**. **Send approval email — how to sign in, payment and our terms (goes out once the account is open in Shopify)** is ticked at the start. The result window says what Shopify got. If it says "Shopify was not updated", press **Sync again** on the application.
4. **Connect to an existing customer…** — search the customer, then **Connect**. "The company in Shopify takes that customer's name, address and payment terms from IMS — the application's own details are not used." **Send approval email — tick it if this person is waiting to hear from us (off when they already order with us)** is not ticked at the start.
5. **Reject…** — **Why** is optional ("kept in IMS"). **Send decline email — a short note that we can't approve it now (your reason above is never included). Untick for a duplicate.** is ticked at the start — not ticked when the email or account already has an approved account. Press **Reject**. **Undo the rejection…** works until the deletion starts.
- "This email or Shopify account already has an approved account" — most likely the customer applied again instead of logging in. Reject it as a duplicate and tell them to log in with their approved account.
- A company with more than one location in Shopify: IMS connects only the first one. Tick the box after looking at the company in Shopify.

**Approving as a new customer — three cases**
When you press **Check**, IMS looks for the application's email and for customers that look alike:
1. **A customer on this shop's side has the same email** — approving as new is refused: "The application's e-mail already belongs to … — connect the application to that customer instead, or reject it as a duplicate — nothing was saved". Use **Connect to an existing customer…**, or **Reject…** it as a duplicate.
2. **The email is different, but the name, phone or area look alike** — "Looks like a customer already in IMS" with the customers. If one is the same business, press **Connect to this customer…**. If not, tick "I checked: this is a different business — make a new Wholesale customer." and press **Approve**.
3. **The same email is only on a customer of the other shop** (for example an aonebeauty.com customer) — the same box, with "the same e-mail is used by a customer on the other store … Do not connect this wholesale sign-up to that customer." That customer has no connect button. Under "Same person as the other store's customer?" choose:
   - **No — not the same person** (the start), tick "I checked: this is a different business — make a new Wholesale customer." and approve; or
   - **Same person as** *name* (*tier*) **— make a separate customer for this store and link the two**. The box then reads "A new Wholesale customer is made for this store and linked to … as the same person." (**Not the same person** undoes the choice). If other customers look alike too, tick "I checked: the other look-alikes are different businesses." and approve.
   Either way the person then has one customer for each shop with the same email. That is normal — each shop's orders go to its own customer. "Linking only marks them as the same person — prices, balances and payment terms stay separate." The link shows under **Other store** in **Customers**.

**Emails to the applicant**
IMS emails the applicant when you approve or reject — from ims@asung.ca; replies go to info@asung.ca. The words are set in [Settings › Documents](07-settings.md#set-documents).
- The approval email goes once, when the company is fully connected in Shopify — then the customer can sign in and see prices. It tells them how to sign in, the payment and our terms.
- The decline email goes when the rejection is carried out (10 to 20 minutes after **Reject**). It never includes your reason. An undone rejection sends nothing.
- The approval email goes only from **Approve as a new customer…** and **Connect to an existing customer…** — not to accounts connected in bulk at the switch-over.
- While emails are switched off for the shop, each tick box says "— emails are switched off for this store for now; nothing will be sent". An application decided while they are off gets no email later, even after they are switched on.
- The application's **Notice to them** line shows what happened: "Approval email sent …" or "Decline email sent …" with the time and the address, "… queued …", a failure in red with the reason, "Approval email goes out when the Shopify company is fully connected", "Decline email goes out when the rejection is carried out", or "No email (not chosen)". If one failed, tell IT.

**Watch out**
- A row or an application that is sorted leaves the list by itself.
- Price tiers and inactive customers are changed only in **Customers**, by managers.
- Tick **Send decline email** off for a duplicate — the person already has an approved account and should just sign in.

<a id="sales-cancel"></a>
## Cancel an order
<!-- screen: so.html · BUILD 2026-12-09 · so fc v2 · dk2 -->
<!-- who: sales, manager -->

**What it is**
Cancelling closes an order for good and keeps it on record. It is for a confirmed order, or a draft that was confirmed once before. A draft that was never confirmed is not cancelled — use **Delete draft** (see [Take an order back](#sales-undo)).

**How — Managers and above**
1. On a confirmed order still in IMS — or a draft that was confirmed before — press **More ▾** › **Cancel order…** (under the line).
2. Type the **Reason** (required) and press **Check**.
3. Read the result: "Orders that will be cancelled (split-off orders go with it)". For example SO-99001 and SO-99001a go together.
4. If the order had taken over backorders from older orders, choose **Reopen** or **Keep closed**. You must choose one.
5. Press **Cancel the order**.

**What happens**
- Reserved stock is released for other orders.
- A coupon used by the order can be used again.
- The order shows **Cancelled**. There is no undo.
- If the order was on a Freightcom quote that is not booked yet, that quote is closed. Other orders on it are quoted again with **Get freight quotes**. A booked shipment is left as it is, and IMS raises an alert.

**Web orders — cancel in IMS, Shopify follows**
- Cancel a web order here in IMS. Do not delete or cancel it in Shopify.
- When the order and all its split-off orders are cancelled and nothing was shipped, IMS cancels the Shopify order by itself. Shopify puts the stock back and sends the customer no email.
- If the customer has already paid (paid or authorized in Shopify), the Shopify order stays open and the order shows "Cancelled in IMS — Shopify order still open because money was taken; settle the money first". Settle the money first — see [Credit notes](#sales-credits).
- If IMS could not cancel it in Shopify, the order shows "Not cancelled in Shopify — IMS cancelled this order but could not cancel it in Shopify; cancel it there by hand". Only then cancel it in Shopify yourself.

**Watch out**
- An order at the warehouse cannot be cancelled. Recall it first, or ask the warehouse to send it back (see [Take an order back](#sales-undo)).
- Staff without the manager role do not see **Cancel order…**. Ask your manager.

<a id="sales-statuses"></a>
## What each status means
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 -->
<!-- who: all -->

**Status — badge and filter**
The badge is the coloured label on an order. The filter is the **Status** list on **Sales Orders**. Warehouse screens: see [Warehouse statuses](04-wms.md#wms-statuses).

| Badge (colour) | Filter | Meaning |
|---|---|---|
| Draft (grey) | Draft | The office is writing it. |
| Confirmed (blue) | Confirmed | Confirmed — next: release to the warehouse. |
| Released to WMS (purple) | With warehouse | Waiting for the warehouse manager. |
| Working (purple) | With warehouse | The warehouse is picking or packing. |
| Finalized (orange) | Finalized — waiting for the office | Ready — the office must **Ship & invoice**. |
| Invoice cancelled (dark orange) | — | Shipped, but its invoice was cancelled — issue the invoice again. |
| Fulfilled (green) | Fulfilled | Done. |
| Cancelled (red) | Cancelled | Closed without shipping. A merged order shows "merged". |

Other filters: **Open** — the default, at the top: everything not finished, leaving out orders waiting on a backorder (**Backorder** or **Backorder ended**) · **Open — with backorders** (everything not finished) · **Working** (the warehouse has started picking), **Draft — reprice suggested**, **Waiting for pickup**, **All**.

**Customer** — type part of a name in **Customer — pick one** and pick the customer from the list. The list then shows only that customer's orders, together with the other filters. **↓ CSV** follows it too.

**Channel** — besides the channels, **Web — asung.ca** and **Web — aonebeauty.com** show the web orders of one store (by the web order number, AS- or AO-). Orders split off a web order count too. **↓ CSV** follows it too.

**Tags next to the badge**
- **unpaid** · **partly paid** · **paid** · **overdue Nd** — see [Customer payments and deposits](#sales-payments)
- **waiting for pickup** · **picked up** — see [Pickup orders and tracking](#sales-pickup)
- **reprice** — prices may be out of date; open the order and press **Reprice ●**
- **split** — the order was split off another one
- **Shopify** — a web order · **Counter** · **Service** · **POS** — the channel (see [POS](05-pos.md#pos-start))

**Days to fulfil**
A fulfilled order shows how long it took from the day it was made to the day it was fulfilled: **same day** (green), 1 to 3 days (amber), more than 3 days (red).

**Quantity totals**
- On an order, the **Lines** heading shows the number of lines and the **Qty** total. When there are set lines (×N), the total in single units follows: "Set lines (×N) counted in single units". After shipping it also shows **Out**. Combo parts are not counted twice — the combo line counts the sets.
- In the **Ship & invoice** preview, the first row under the heading is **Total · N lines** with **Ordered**, **Ships** and **Short**.
- Printed documents (sales order, Ship Ready, invoice, delivery receipt) show a total row under the product table: the quantity total, and the single-unit total when it differs. An invoice with several orders also shows a total for each order. Credit notes do not.

**History**
At the bottom of an order, press **Show history**: who confirmed, moved, split, merged, released, shipped or cancelled the order, and when — document emails too. "Recorded from 2026-11-20 — earlier steps of this order are not in this list. System = Shopify, scheduled jobs and other automatic steps."

<a id="sales-csv"></a>
## CSV downloads
<!-- screen: so.html · BUILD 2026-11-27 · so pl v3 ; so-invoices.html · BUILD 2026-11-27 · inv split v1 ; so-payments.html · BUILD 2026-11-21 · pay fix v1 ; so-credits.html · BUILD 2026-11-25 · cr sr v1b ; so-backorders.html · BUILD 2026-12-01 · bo mail csv v2 -->
<!-- who: office, accounting -->

**What it is**
Most sales screens can download a spreadsheet (CSV).

| Screen | Wide list | One document |
|---|---|---|
| Sales Orders | **↓ CSV ▾** › **Orders** · **Lines** | **More ▾** › **↓ Lines CSV** |
| Sales Invoices | **↓ CSV** · **↓ Lines CSV** | **More ▾** › **↓ Invoice CSV** |
| Customer Payments | **↓ CSV** | **More ▾** › **↓ Payment CSV** |
| Credit Notes | **↓ CSV** | **More ▾** › **↓ Credit CSV** |
| Backorders | **↓ CSV** (All backorders) · **↓ CSV ▾** › **Emails** · **Lines** (Emails tab) | — |

- The sales order lines CSVs have the columns **Customer note** (printed) and **Internal comment** (not printed).

**How**
1. Set the filters and search on the wide list.
2. Press **↓ CSV**. Every row that matches the filters downloads — all pages, not only the one on screen.
3. On one document, the CSV button in **More ▾** downloads that document only.

**Good to know**
- Barcodes and SKUs open in Excel as text, exactly as they are — long numbers do not turn into 1.23E+12 and leading zeros stay.
- The GP columns (gross profit) appear in **↓ Lines CSV** only for people with the `cost` key.
- On **Sales Orders**, one button **↓ CSV ▾** gives both: **Orders** (one row per order) and **Lines** (one row per order line — up to 500 orders). The **Status** column says what the badge on screen says — a confirmed order shows **Backorder**, **Pre-order**, **On hold** or **Backorder ended** when it has that tag.
- **Orders** splits each order's money like the invoice list: **Lines**, **Order discount**, **Freight & charges**, **Surcharge**, **Before tax**, **Tax**, **Total incl. tax**, **Currency**.
- These files are for internal use. Send customers the printed documents (see [Print and email](#sales-print-email)).

<!-- rulings: 245, 246, 277, 282, 283, 284, 298, 311, 312, 321, 322, 324, 329, 349, 357, 433, 434, 436, 437, 438, 441, 442, 443, 449, 452, 455, 467, 468, 469, 473, 484, 488, 489, 490, 507, 514, 516, 517, 526, 529, 532, 540, 541, 545, 546, 549, 590, 602, 609, 610, 612, 628, 709, 713, 714, 715, 719, 720, 723, 724, 725, 726, 727, 729, 761, 762, 768, 769, 770, 771, 843, 865, 866, 876, 877, 889, 900, 901, 948, 949, 1041, 1050, 1054, 1056, 1058, 1060, 1061, 1065, 1066, 1067, 1068, 1069, 1070, 1071, 1072, 1074, 1077, 1078, 1079, 1172, 1174, 1200, 1201, 1202, 1203, 1204, 1205, 1206, 1207, 1208, 1209, 1210, 1259, 1260, 1267, 1693, 1694, 1695, 1698, 1701, 1702, 1703, 1704, 1705, 1707, 1711, 1779, 1780, 1782, 1783, 1785, 1786, 1788, 1791, 1914, 1915, 1917, 1922, 1924, 1926, 1927, 1935, 1937, 1938, 1939, 1940, 1946, 1947, 1948, 1949, 1951, 2018, 2019, 2020, 2021, 2022 -->
