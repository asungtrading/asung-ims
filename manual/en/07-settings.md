# 7. Settings

<!-- sections 1-11 written (manual-7a · 7b) · sections follow the work of admins and managers -->
<!-- out of this chapter: what each key opens -> chapter 0 Roles and keys · B-grade stock -> chapter 3 -->

<a id="set-start"></a>
## What is in Settings
<!-- screen: ims-auth.js · BUILD nav v29 ; settings.html · BUILD 2026-12-09 · set v22 · dk1 ; system-check.html · BUILD 2026-10-24 · sc v2 -->
<!-- who: manager, admin -->

**What it is**
**Settings ▾** holds the lists and switches the rest of IMS uses: staff, brands, bins, the bin route, carriers, warehouses, deals, document layouts, freight quotes and the QuickBooks connection. The web shops are under **Integrations ▾** › **Shopify Stores**. Most people only look; a few can change.

**Who can change what**

| Screen | You see it with | You can change it with |
|---|---|---|
| **Settings** — lists, including **Warehouse** | the `master` key | the `master` key at write |
| **Settings** — Bin route | the `master` key | the `master` key at write |
| **Settings** — Shipping quotes · Carrier pickups | the `master` key | the `master` key at write |
| **Settings** — Backorder emails · Documents · Google Drive | the `master` key | different for each part — see its section |
| **Settings** — QuickBooks | the `master` key | admins only |
| **Surcharge Groups** | the `master` key | admins only |
| **Staff** | the `staff` key | the `staff` key at write, for people below your role |
| **Discount Rules** | the `master` key | the `master` key at write |
| **Price Lists** | the `master` key (with the `sales` key, from a customer's **Price list** link) | the `master` key at write |
| **Settings** — QuickBooks matching, with Supplier invoice lines | the `master` key and the QuickBooks key (`qbo`) | the QuickBooks key at write — the **Rounding limit** there: the `master` key at write |
| **Shopify Stores** | the `shopify` key | the `shopify` key at write — check, link and push · admins add, change and pair stores |
| **System Check** | no key | — it only shows |

For the keys themselves, see [Roles and keys](00-getting-started.md#start-roles-keys).

**The sections**
- [Staff](#set-staff)
- [Lists: brands, units, payment terms, bins, carriers, services](#set-master) · [Bin route](#set-bin-route)
- [Shipping quotes](#set-shipping-quotes) · [Carrier pickups](#set-carrier-pickups)
- [Discount rules and deals](#set-deals) · [Coupons](#set-coupons) · [Price lists](#set-price-lists)
- [Surcharge groups](#set-surcharge)
- [Documents](#set-documents) · [Backorder emails](#set-mail) · [Google Drive](#set-drive)
- [Shopify stores](#set-shopify)
- [QuickBooks — the connection](#set-qbo-connect) · [QuickBooks matching](#set-qbo-matching) · [QuickBooks matching — Supplier invoice lines](#set-qbo-supplier-lines)
- [System Check](#set-system-check)

<a id="set-staff"></a>
## Staff
<!-- screen: staff.html · BUILD 2026-10-29 · st v3c -->
<!-- who: manager, admin -->

**What it is**
**Staff** (**Settings ▾** › **Staff**) lists everyone who can sign in: name, email, role, keys and branches.

**Who**
A person with the `staff` key at write. "You can only create and edit people below your own rank." An admin can edit everyone.
- Without the key: "Read only — you need the 'staff' permission to change people."
- Someone at or above your role: "Read only — this person is at or above your own rank."
- Yourself: "Read only — you cannot edit your own record. Ask someone above you." An admin can edit their own name and note, but not their own role, status, keys or branches — "you would lock yourself out".

**How — add a person**
1. Press **+ Add staff**.
2. Type **Name** and **Email** (for example Staff C, staff.c@example.com). "This becomes the login email."
3. Choose the **Role**. You can only choose roles below your own.
4. Press **Create account**.
5. "Account created — hand these over once." Press **Copy** and give the email and the temporary password to the person. "This temporary password is shown only now. It cannot be retrieved later."
6. Press **Done**.

The new person signs in and sets their own password with **Change Password** (see [Sign in](00-getting-started.md#start-sign-in)).

**How — change a person**
1. Click the person in the list.
2. Change **Name**, **Role**, **Active** or **Note**.
3. **Access** — the keys:
   - Tick **WMS**, **IMS** or both to show that mode's keys. "With none ticked every screen shows."
   - For each key choose **none**, **read** or **write**.
   - A key used in both modes, such as `freight_booking`, shows under WMS and under IMS. It is one key.
4. **Location** — the branches. Tick the branches this person works in. "None ticked = every warehouse." It counts only for a manager or worker; a supervisor or admin works in every branch.
5. Press **Save**. **Revert** drops the changes.

**Good to know**
- "There is no delete — inactive people keep their row." To stop someone signing in, untick **Active**.
- If you untick a mode under **Access**, its keys are set to none when you save. The form warns in yellow first.
- The `cost` key also decides who sees supplier costs, price formulas and the cost columns in **↓ Export…**. It is off unless you switch it on. The person sees the change after reloading the screen.
- A forgotten password needs nothing from you. The person presses **Forgot your password?** on the sign-in screen (see [Sign in](00-getting-started.md#start-sign-in)).

**Watch out**
- The email is the login. It is shown, not changed.

<!-- SCREENSHOT: set-staff-1 · a person open on Staff with Role, Access and Location -->

<a id="set-master"></a>
## Lists: brands, units, payment terms, bins, carriers, services
<!-- screen: settings.html · BUILD 2026-12-09 · set v22 · dk1 ; ims-label.js · lbl v1b -->
<!-- who: manager, admin -->

**What it is**
**Settings** (**Settings ▾** › **Settings**) shows the lists on the left. Click a list to open it. Everyone with the `master` key sees them; the `master` key at write changes them.

**Every list**
- **Search** finds by name (or code). **Active only** hides what is switched off.
- ← and → move through the pages, 100 rows at a time.
- **Source** shows where a row came from: "manual" (made in IMS) or "before IMS".

**The lists**

| List | What it is for | You can |
|---|---|---|
| **Brand** | Product brands | add · switch off and on |
| **Category** | Product categories | add · switch off and on |
| **Unit** | Units of measure | add · switch off and on |
| **Currency** | Currencies | look only |
| **Payment Term** | Customer and supplier payment terms | add · switch off and on |
| **Account** | Accounts, by code. **Currency** "is set only on foreign-currency payable and receivable accounts — empty means CAD" | look only |
| **Warehouse** | Branches — "the shipping contact and Freightcom account are used for freight quotes" | edit the shipping contact, Freightcom account, time zone and closing time |
| **Bin** | Shelf places in each branch — "Thousands of bins — search for the one you need" | add · switch off and on · mark B-grade · print labels |
| **Bin route** | "The walking order of bins in each warehouse — picking follows it" | change the order — see [Bin route](#set-bin-route) |
| **Carrier** | "Picked at Ship & invoice — the kind decides email and tracking" | add · edit |
| **Service** | "Billed on service orders as quantity × unit price — tax follows the order" | add · edit |

Currency and Account are look only. Warehouses cannot be added here, and a warehouse's name and address are not changed here — **Edit** shows the address only: "The address is shown here only. Freightcom pickups use it — if a warehouse moves, tell an admin." Tax rules are picked on customers and orders, not kept here. If one of these needs to change, ask the IMS administrator.

**How — add to a list**
1. Open the list and press **+ Add** (for example **+ Add brand**).
2. Type the **Name**. "It cannot be renamed later — check the spelling first."
3. Fill the other boxes, if the list has them, and press **Add**.
- If the name is already there but switched off, IMS says so: untick **Active only**, find it and switch it on instead.

**How — switch off**
1. Press **Switch off** on the row. "Nothing is deleted — records that already use it keep it."
2. To use it again, press **Switch on**.

Names cannot be changed. To rename, switch the old one off and add a new one.

**Payment Term**
- **Net days** — "Days until the invoice is due — 0 = due on the invoice date."
- **Discount days** and **Discount %** — the early-payment discount, for example 10 days and 2% for 2% 10 Net 30. Fill both or neither.
  These two are used only on supplier invoices (purchase orders) for now. Customer invoices show only the due date — an early-payment discount for customers is not ready yet.
- **Split** — "Paid in parts, e.g. 50% COD & 50% Net 30 — Net days is the later part".

**Unit**
"A set's unit is its pack number — a 12-pack set uses the unit 12."

**Bin**
- Choose the **Warehouse**, then the **Name** — "use the spelling on the shelf label".
- **Staging** — "A staging spot (dock, receiving area), not a shelf".
- **Mark B-grade** makes it a B-grade bin. "The bin must be empty in the books first." **Unmark B-grade** makes it a regular bin again — move its B-grade stock out first (see [B-grade stock](03-inventory.md#stock-bgrade)).
- **Print labels…** prints barcode labels for many bins at once (see [Print barcode labels](03-inventory.md#stock-labels)).
- A new bin starts under **Not on the route** on **Bin route** — give it its place there (see [Bin route](#set-bin-route)).

**Warehouse**
Freight quotes and bookings use these. Press **Edit** on a warehouse (a switched-off warehouse has none).
1. **Contact**, **Phone** and **Email** — "Sent to the carrier as the ship-from contact on freight quotes and bookings. A quote is refused without a 10-digit phone."
2. **Freightcom account** — 2 – 10 letters or digits, for example TOR. "Quotes from this warehouse use the Freightcom account with this key. Empty = no Freightcom quotes from this warehouse." IMS asks before it changes.
3. **Time zone** — "Pickup times and carrier cutoffs at this warehouse are in this time zone." Edmonton uses **America/Regina**. IMS asks before it changes.
4. **Closes at** — when the warehouse closes (24-hour). "A booking made after this moves the pickup to the next day, and a pickup window ends here."
5. Press **Save**.
- The address is shown, not edited here.

**Carrier**
1. Press **+ Add carrier**, or **Edit** on a row.
2. **Kind**: **Carrier — tracking number · shipping email**, **Pickup — customer collects** or **Delivery — our truck**. "The kind cannot change — it decides what old orders did."
3. For a carrier: **Shopify name** ("exactly as in Shopify's carrier list") and **Tracking link** ("{number} is replaced by each tracking number").
4. For a carrier: **Freightcom names** — "The carrier name as Freightcom sends it in quotes — one carrier can have several (case and spaces do not matter). A quote from a carrier with no name here cannot be picked. Each name belongs to one carrier only." Type one per line, or type part of a name in the box under it and press **Add**.
5. **Active** off = "not offered at Ship & invoice (old orders keep the name)". Press **Save**.

**Service**
1. Press **+ Add service**, or **Edit** on a row.
2. **Name** — "customers see this name on the invoice". It cannot change later.
3. **Unit price** — "Filled in when the service is picked on an order; staff can change it on the line." **Sales account** — the account it is booked to.
4. Press **Save**.

<!-- SCREENSHOT: set-master-1 · Settings with the lists on the left and Payment Term open -->

<a id="set-bin-route"></a>
## Bin route
<!-- screen: settings.html · BUILD 2026-12-09 · set v22 · dk1 -->
<!-- who: manager -->

**What it is**
**Settings** › **Bin route** is "The walking order of bins in each warehouse — picking follows it". Pick lines, the split preview on **Split & Waves** and the bin list at put away all follow it. Everyone with the `master` key sees it. "Only staff with master rights can change the route."

**The three lists**
- **On the route** — "# is the place on the walk. Stock is what the books say is in the bin now (Empty = nothing on the books)."
- **Not on the route** — "Bins that were never given a place — new bins land here." While there are any, a yellow line says so: "They come last in pick lists until you give them a place."
- **Taken off** — "Bins taken off the route on purpose (e.g. a shelf that was removed). They come last in pick lines."
- Switched-off bins are not listed — "they keep their place and come back when switched on under Bin."

**How — Managers and above: change the order**
1. Choose the warehouse at the top.
2. Find the bins with **Find a bin** and the stock filter (**All bins**, **Empty**, **With stock**, **Negative stock**).
3. Tick the bins to move. You can tick several.
4. Press **after this** on the row they should follow — or type that bin in **Put after** and press **Move**. **To the front** puts them first.
5. **Take off the route** moves the ticked bins to **Taken off**. To bring them back, tick them and put them after a bin.
- **Clear** unticks everything.

**Good to know**
- **Download CSV** — "Every bin of this warehouse in route order", with its stock.
- Stock here is the books, not a count. If a bin looks wrong, count it and fix it with a stock adjustment (see [Stock adjustments](03-inventory.md#stock-adjustments)).
- A warehouse with no route yet (Edmonton) has its bins under **Not on the route**, and its pick lines keep the zone and bin order.

<!-- SCREENSHOT: set-bin-route-1 · Bin route: On the route with a few bins ticked and the Put after bar -->

<a id="set-shipping-quotes"></a>
## Shipping quotes
<!-- screen: settings.html · BUILD 2026-11-11 · set v18 -->
<!-- who: manager, admin -->

**What it is**
**Settings** › **Shipping quotes** sets two things for Freightcom freight quotes: the customer markup, and which warehouses can quote. Quoting and booking themselves are in [Freightcom — quote, book and label](04-wms.md#wms-freightcom).

**Who**
Everyone who opens **Settings** sees it. The `master` key at write changes the markup. Others see "Only staff with master rights can change this."

**Customer markup**
- "The freight line on the invoice = the Freightcom price before tax × (1 + this %), rounded to the cent. The customer's tax is added once on top."
- To change it, type the % (0 – 100, up to two decimals) and press **Save**. IMS asks first: "New quotes use it. Quotes already made keep their numbers."
- "Web orders already paid at checkout keep the freight the customer paid."

**Warehouses**
Each active warehouse shows its Freightcom account and:
- **connected** — quotes can be made from it.
- **no key on the server yet** — the account needs its key on the server. Ask the IMS administrator.
- **no Freightcom account** — no quotes from this warehouse.
- **no phone — quotes are refused**.
- **status not available to you** — your keys cannot read the connection.

The account, phone and contact are set under **Warehouse** (see [Lists](#set-master)).

**Good to know**
- "Freightcom TEST environment — prices are not real." shows when IMS is set to Freightcom's test system.

<a id="set-carrier-pickups"></a>
## Carrier pickups
<!-- screen: settings.html · BUILD 2026-11-11 · set v18 -->
<!-- who: manager, admin -->

**What it is**
**Settings** › **Carrier pickups** says, for each warehouse, "which carriers come on a regular run, and the cutoff for a same-day pickup". Freight bookings use it.

**Who**
Everyone who opens **Settings** sees it. The `master` key at write changes it. "Ask the warehouse lead for these."

**What you see**
One table for each active warehouse, with its time zone and closing time ("closes …", or **not set**). **Change under Warehouse** opens the warehouse list. Each carrier is one row.
- **Regular pickup** — "the carrier already comes to this warehouse on its usual run, so a box booking just joins that run (no pickup time is sent). Not ticked — each booking asks the carrier to come, from the ready time until the warehouse closes. Pallets always ask for a pickup."
- **Cutoff** — "after this time (warehouse time) a booking made today is picked up the next day, and the carrier shows as "past cutoff" in the quotes. Empty = no cutoff known. When Freightcom sends the carrier's real cutoff, that comes first."
- **Note** — for example "driver around 3 pm". **Updated** shows who changed it last and when.

**How**
1. Tick **regular pickup**, type the **Cutoff** (a time like 16:30) and a **Note**.
2. Press **Save** on that row.
3. **Clear** puts the row back to **not set** — "no regular pickup, no cutoff". IMS asks first.

**Good to know**
- "A carrier left as "not set" has no regular pickup and no cutoff."
- A cutoff after the warehouse's closing time shows red "after closing". Change the cutoff, or the closing time under **Warehouse**.
- Only active carriers of the kind **Carrier** are listed. Add them under **Carrier** (see [Lists](#set-master)).

<!-- SCREENSHOT: set-carrier-pickups-1 · one warehouse with carriers, Regular pickup, Cutoff and Note -->

<a id="set-deals"></a>
## Discount rules and deals
<!-- screen: discount-rules.html · BUILD dr v4 ; ims-export.js · export v2 -->
<!-- who: manager, admin -->

**What it is**
**Discount Rules** (**Settings ▾** › **Discount Rules**) holds the deals. A deal is a **Line discount** (a % off certain products) or an **Order discount** (a % off the whole order from a set amount). How the discounts meet on an order is in [Discounts, deals and surcharges](01-sales.md#sales-discounts-deals). This section is about making them.

**Who**
Everyone with the `master` key sees the deals. The `master` key at write makes and changes them.

**How — find a deal**
1. Choose **Live (on · not ended)**, **Off or ended** or **All**, and **Line discounts** or **Order discounts**.
2. Type in **Search deal name**. Click a deal to open it.
3. **Price check…** shows what one customer would pay for one product: choose **Customer**, **Product**, **Quantity** and **Order date**, then **Check**. "Line discounts only — the biggest one wins."

**How — make a line discount**
1. Press **+ New line discount**. Type the **Name**. Tick **Active**.
2. **From** and **To** — "Empty dates = always on. Dates are checked against the order date."
3. Under **Lines**, press **+ Add line**. Type the **Discount (%)**.
4. **Minimum**: **None**, **At least** a number each, or **Full case**.
5. Add what the line covers: **Applies to** or **Except**, then **Brand**, **Category**, **Tag** or **Product**, and press **Add**.
6. **Customers** (optional): **Only** or **Not**, then **Customer**, **Branch** or **Price tier**, and press **Add**. "No customer rules — every active customer."
7. Press **Create deal**.

**Example**
A line with **Discount (%)** 30, **Minimum** **At least** 6 each, **Applies to** **Product** DEMO-001. An order line of 6 or more DEMO-001 gets 30% off; 5 gets nothing from this deal.

**How — make an order discount**
1. Press **+ New order discount**. Type the **Name**, tick **Active**, set **From** and **To**.
2. Under **Amount tiers**, press **+ Add tier**. Type **Order total from ($)** and **Discount (%)**. Add more tiers for bigger orders.
3. Tick **Coupon required** if only orders with a coupon get it (see [Coupons](#set-coupons)).
4. Add **Customers** rules if needed, and press **Create deal**.

**How — change or switch off**
1. Open the deal and press **Edit**. "Change what you need, then save once — the server checks everything first."
2. To stop a line, press **Turn off** on it. "Lines that orders already used are turned off, not deleted."
3. To stop the whole deal, untick **Active**.
4. Press **Save**. IMS shows **What changes**, or **Please confirm** with warnings — then **Save anyway**.

**Good to know**
- **Paste lines…** adds many products at once — one per row: SKU, discount %, at least. For example `DEMO-001  30%  6`. "Nothing is added until you check the list."
- Customer rules: "Same kind = any of them · different kinds = all of them · a "Not" rule always wins."
- **Open orders using it** shows how many open orders the deal touches. After a change, those drafts suggest **Reprice** (see [Discounts, deals and surcharges](01-sales.md#sales-discounts-deals)).
- A deal cannot be deleted. Switch it off.
- On a deal's **Products** list, sets are folded. Press **▸ sets** to show them: "Sets get the same deal as their single (a set line counts its singles)".

**Export the deals**
- On the wide list, **↓ Export rules…** gives "one row for each discount line of the deals on this list now", and **↓ Export products…** "one row for each active product the deals on this list reach today". Both follow the filters you have set.
- On one deal, **↓ Rule CSV…** gives that deal as written, and **↓ Products CSV…** every active product it reaches today (line discounts only).
- You pick the columns, as in [↓ Export…](00-getting-started.md#start-search-filter).

**Watch out**
- If someone else saved the deal after you opened it, nothing is saved. Press **Load the latest version** and make your change again.

<!-- SCREENSHOT: set-deals-1 · a line discount in Edit with Lines, Minimum and Applies to -->

<a id="set-coupons"></a>
## Coupons
<!-- screen: discount-rules.html · BUILD dr v4 -->
<!-- who: manager, admin -->

**What it is**
A coupon is a code for one customer on one order discount. "One code per customer · used once · on this deal only." Using a coupon on an order is in [Use a coupon](01-sales.md#sales-coupons).

**Who**
The `master` key at write.

**How — issue coupons**
1. Open an **Order discount** deal with **Coupon required** ticked.
2. Under **Coupons**, press **Issue coupons**.
3. Type part of a customer name and press **Find**. Click each customer to add.
4. **Expires on** — "empty = no limit · checked against the order date".
5. **Code prefix** — optional, 2–8 letters or digits.
6. Press **Issue n coupons**. The list shows each customer and code. Press **Copy list** to send the codes, then **Done**.

**How — void a coupon**
1. Press **Void** next to the code. "It can never be used after this." Add a note if you like.
2. If the coupon was on draft orders: "Voided. It was taken off … draft order(s)."

**Good to know**
- The heading shows how many are **unused**, **used** and **voided**.
- To change a coupon's last day, void it and issue a new one.

<!-- SCREENSHOT: set-coupons-1 · Issue coupons with customers picked and Expires on -->

<a id="set-price-lists"></a>
## Price lists
<!-- screen: price-lists.html · BUILD 2026-11-26 · pl v1 ; customers.html · BUILD 2026-11-26 · cs pl v1 ; ims-auth.js · BUILD nav v29 -->
<!-- who: manager, admin -->

**What it is**
A price list holds the prices agreed with a customer, one price per SKU. Put the list on the customer, and that customer's orders take the agreed price for the SKUs on it. **Settings ▾** › **Price Lists**.

**How it prices an order**
- A price-list line is priced by IMS: **Unit** = the agreed price, no line discount. The line shows the tag **price list**.
- Deals on a product and the customer's **Discount %** do not go on top of a price-list line. The order discount and coupons still apply.
- A SKU that is not on the list keeps its tier price.
- Several customers can use one list — for example a head office and its stores.
- Only draft orders follow the list. Confirmed orders keep their prices when the list changes. See [A customer's price list on orders](01-sales.md#sales-price-list).

**Who**
The `master` key at write makes and changes lists and puts them on customers. People with the `sales` key can open a list from a customer's **Price list** link and look.

**How — make a list**
1. Press **New**.
2. Fill in **Name**, **Currency** (CAD to start) and **Note**, and press **Save**.

**How — paste prices**
1. Open the list and press **Paste lines…**.
2. Paste rows from a spreadsheet, one row per SKU: **SKU · price · start date (YYYY-MM-DD, blank = today) · note**. Dollar signs and thousands commas are fine.
3. Press **Check**. Each row shows what will happen: new, changed (was → new), the same, or an error in red.
4. "Fix the red rows and check again — nothing is saved while any row has an error."
5. When it says "Looks right — press Save.", press **Save**.

**How — change a price**
- For a price that changes on a day, paste a new line with the new start date. "The SKU and start date cannot change — paste a new line with a new start date for a price that changes on a day."
- **✎** on a line changes its price and note.
- **Off** turns one line off — "an earlier line of the SKU takes over". **On** turns it back on.
- **Take off** takes the SKU off the list — "turns every line of it off". Lines are never deleted.
- **History** shows the price history of that SKU on the list.

**How — put a list on a customer**
1. Open the customer (**Sales ▾** › **Customers**). On the **Price list** line, press **Change**.
2. Pick the list. "Only lists in CAD (this customer's currency) are shown." **None — use tier prices** takes the list off.
3. Press **Save**. "New lines on this customer's orders take the list price from now on. Lines already on draft orders move when you Reprice (or Apply price list) — those drafts get the reprice flag. Confirmed orders keep their prices."
4. On the list, **Customers on this list** shows every customer that uses it.

**Which price counts**
- For each SKU, the line with the latest start date on or before the order date counts. A line that is off does not count.
- Under each price, IMS shows how far it is from a tier price — for example "+4.0% vs Wholesale $16.91".

**When IMS says no**
- A product that is not for sale, a product that is turned off, or a set that is not sold on its own cannot go on a list.
- A list in another currency cannot go on a customer.
- A list that customers use cannot change its currency or be turned off. Take it off the customers first.

**Good to know**
- Customers who use the customer portal see their list prices there too, after the portal's next price refresh.

<!-- SCREENSHOT: set-price-lists-1 · a price list with Prices, Customers on this list and Paste lines -->

<a id="set-surcharge"></a>
## Surcharge groups
<!-- screen: surcharge-groups.html · BUILD 2026-10-02 · sg v1 -->
<!-- who: admin -->

**What it is**
A surcharge group is a charge added per unit to certain products — for example a tariff. Products in an active group carry it on new sales order and POS lines.

**Who**
The `master` key sees the groups. Only admins change them.

**How — make a group**
1. Press **New group**.
2. **Name** — "This name is printed on the order line and the invoice."
3. **Charge as**: **% of the unit price** or **$ per unit**, and the amount.
4. Press **Check**, then **Save**.

**How — put a product in a group**
On the product, press **Edit** and choose the **Surcharge group** (see [Find and change a product](03-inventory.md#stock-products)).

**How — switch a group off or on**
- **Turn off**: "New sales order and POS lines stop picking this surcharge up. Products stay in the group, so turning it back on brings it back. Lines already on draft orders keep what they have."
- **Turn on**: "New sales order and POS lines for the products in this group pick the surcharge up again from now on."

**Good to know**
- The list shows **Products** in each group and **Open draft lines** that carry it.
- A surcharge on one order line can also be set by hand (see [Discounts, deals and surcharges](01-sales.md#sales-discounts-deals)).

<a id="set-documents"></a>
## Documents
<!-- screen: settings.html · BUILD 2026-12-07 · set v20 · dk1 ; ims-doc.js -->
<!-- who: admin -->

**What it is**
**Settings** › **Documents** sets what invoices, credit notes, sales orders, Ship Ready, internal receipts and packing lists look like: the company details, the logo, the layout and the words.

**Who**
- Company details, logo, wording and columns: an admin, a supervisor or someone with the `master` key.
- Layouts — upload and **Use this version**: an admin, or a supervisor with the Document templates key.

**How — company details**
1. Fill **Name**, **HST no.**, **Website**, both branches (**Label**, **Street**, **City · province · postal**, **Phone**, **Email**), **Terms & conditions** and **Date format**.
2. Press **Save company details**. "Both branches print at the top of every document. A branch with no street is left out."
3. **Logo**: choose a PNG or JPEG up to 2 MB and press **Upload logo**. **Remove logo** prints the company name instead.

**How — choose the layout**
1. Under **Document**, choose the kind.
2. **Layout in use** shows the version printing now, and the list of versions.
3. To see one, type a number under **Preview** and press **Preview the layout in use** or **Preview the layout in the box**. "Uses a real document. Nothing is saved or sent."
4. On a version that **Passed**, press **Use this version**. "Documents already printed or sent do not change."

To go back to an older layout, press **Use this version** on the older version. "Older versions are kept — nothing is deleted."

**How — add a new layout version**
1. Upload the layout file you were given, or paste it in the box.
2. Type what changed and press **Check**. Fix anything that is not accepted.
3. Press **Save as new version**. "Saving does not change what prints until you press Use this version."

**How — wording and columns**
1. **Title**, and the switches **UPC column**, **Line comments** and **Account code on freight lines**.
2. **Email subject** and **Email message** — the subject and message of the email that carries this document. Sending is on [Print and email](01-sales.md#sales-print-email).
3. Press **Save wording & columns**.

**Packing list**
- **Packing list** is one of the kinds under **Document**. Its preview number is an **Invoice no.**.
- The only switch is **Barcode column**. There is no **Email subject** or **Email message**: "A packing list has no email of its own — it rides on the invoice email of a carrier or freight order. Picked up and delivered orders get none." (see [Print and email](01-sales.md#sales-print-email)).
- The layout in use is the switch: while no packing-list layout is in use, no invoice email carries one and **Print ▾** › **Packing list** prints nothing. Upload and **Use this version** last, when everything else is ready.
- The preview on this screen shows the sheet inside the window, without page margins. The printed and emailed sheet uses the page size and margins set in the layout.

**Wholesale approval email · Wholesale decline email**
Two kinds under **Document** are emails only — no layout, no preview, no switches, no versions. They hold the words of the emails IMS sends to a wholesale applicant (see [Shopify Accounts](01-sales.md#sales-shopify-accounts)).
- **Wholesale approval email**: "Sent once when an approved wholesale sign-up is fully connected in Shopify (the customer can sign in and see prices). Staff can untick it in the approve window."
- **Wholesale decline email**: "Sent when a rejected wholesale sign-up is carried out. The staff's reason is never included. Staff can untick it in the reject window."
- Both are plain text. "Replies go to info@asung.ca."
1. Choose the kind under **Document**.
2. Change **Email subject** and **Email body**. **Names you can use** lists the names that are filled in for each applicant — for example `{{application.contact_name}}`, `{{branch.phone}}` or `{{company.terms}}` (the same terms as on invoices). A name not on the list is refused when you save.
3. Press **Save email wording**. "The subject and the body cannot be empty."
- There is no version list and no undo: keep a copy of the old words before a big change. An email already queued keeps the words it was made with.
- Who: an admin, a supervisor or someone with the `master` key — others see the words only.

**Watch out**
- "This document cannot print until a layout is in use."

<!-- SCREENSHOT: set-documents-1 · Documents with Layout in use, the version list and Preview -->

<a id="set-mail"></a>
## Backorder emails
<!-- screen: settings.html · BUILD 2026-11-11 · set v18 -->
<!-- who: admin -->

**What it is**
**Settings** › **Backorder emails** controls the emails that tell customers their backordered goods have arrived.

**Who**
Each setting shows who can change it: "Only an admin can change this." or "Only a manager with the master permission can change this." Each one shows who changed it last.

**How**
1. **Emails** — **Turn on** or **Turn off**. On: "Runs start on the scheduled mornings and emails go out." Off: "Emails that are already waiting stay waiting until this is on."
2. **Customer mail is live** — **Live**: "This database sends real customer mail." **Not live**: "every email must go to the Test mode address below (an @asung.ca address)." **Make live** and **Make not live** switch it.
3. **Test mode — send every email to** — "every email — invoices, credit notes, orders and backorder emails — goes to it instead of the customer, and the customer's address goes in the subject." Leave it empty for real customers. "It can be empty only while customer mail is live."
4. **Sent from** — the address customers see. It must be set up as a "Send mail as" address in the company mailbox.
5. **Sender name** and **Replies go to** ("Empty = replies go to the "sent from" address").
6. **Schedule** — for each branch tick **Send for this branch**, the days, the hour and the time zone. Press **Save schedule**.
7. **Part of a line that came in** — the % of the backordered quantity that must arrive before the customer gets an email. Press **Save**.

**Good to know**
- "Each branch runs once on each checked morning at that hour in its own time." "Holidays are not skipped."
- Stock from a purchase receipt or a transfer counts toward the %. "Stock from returns, adjustments or counts is emailed only when the whole line can ship. Each line is emailed once."

<a id="set-drive"></a>
## Google Drive
<!-- screen: settings.html · BUILD 2026-11-12 · set v18a -->
<!-- who: admin -->

**What it is**
**Settings** › **Google Drive** sends a kept copy of invoices, credit notes and PO documents to the company's shared drive (see [Upload the supplier's documents](02-purchasing.md#purch-documents)).

**Who**
Only an admin changes it. Others see "Only an admin can change this."

**How**
1. **Start date** — pick a date and press **Save**. "Invoices and credit notes issued on or after" this date "get a kept copy (the PDF as it looked when issued) and go to Drive." **Clear** stops new copies.
2. **Send to Drive** — **Turn on** or **Turn off**. On: "Waiting files go to the shared drive every minute." Off: copies are still made and wait.
3. **Shared drive** — the id of the shared drive, and **Open in Drive**. "Change it only for a test drive."

**Queue**
Shows how many files of each kind went, how many are waiting, and a **Failed** list with the file, the error and how many tries.

**Good to know**
- With **Start date** empty, nothing is kept for Drive and nothing is queued.
- A failed file is tried again by itself. If it keeps failing, tell the IMS administrator.
- **System Check** shows the same summary (see [System Check](#set-system-check)).

<!-- SCREENSHOT: set-drive-1 · Google Drive with Start date, Send to Drive and Queue -->

<a id="set-shopify"></a>
## Shopify stores
<!-- screen: shopify-stores.html · BUILD 2026-11-12 · ss v5b -->
<!-- who: admin, manager -->

**What it is**
**Shopify Stores** (**Integrations ▾** › **Shopify Stores**) connects IMS to each web shop: which prices it shows, which warehouse sends its stock, and which products are linked.

**Who**
- The `shopify` key at read: look only.
- The `shopify` key at write: **Check connection**, link products and push them.
- Admins: **New store**, **Edit**, **Turn off** / **Turn on**, **Go live…** / **Stop live…**, and pairing locations.

**Live — admins only**
The web shops are already live. Do not press **Stop live…** or **Go live…** unless the IMS administrator asks you to.
- **Live**: "IMS sends products and stock, takes orders and updates them in Shopify."
- **Not live**: "IMS only reads this store (Check connection · Link existing products) — nothing is written to Shopify and no orders are taken". A new store starts not live.
- **Stop live…**: "IMS stops writing to this store and stops taking its orders. Waiting product updates stay in the queue and go out when it is live again." Nothing changes in Shopify itself.
- **Go live…**: "From now on IMS writes to the real store: it sends stock for every product with send on (right away, as IMS has it now), sends product changes, takes new web orders and updates them in Shopify." It asks **Read orders from** — the date and time to take orders from, in Toronto time. "Web orders placed before this time are not brought into IMS — handle any of those by hand in Shopify." "Before going live: IMS stock is loaded and right · locations are paired (Check connection shows no warnings) · products are linked."
- Both ask **Check** first, then **Stop live** or **Go live**.
- **Turn off** stops all sync with the store and also stops it being live. After **Turn on** it stays not live until **Go live…**.

**How — a store (admins)**
1. Press **New store**. Give the **Code** ("It cannot be changed later"), the **Label**, the **Shopify address**, the **Price tier** and **Compare-at tier**.
2. **Sell when out of stock**: **Allow** (take orders at zero stock) or **Don't allow** (stop at zero stock).
3. Choose **Send tags** and leave **Key name** as it is unless told otherwise.
4. Press **Check**, then **Save**.

**How — check and pair locations**
1. Press **Check connection**. **Shopify says** lists the store's locations.
2. Admins: for each Shopify location choose the IMS warehouse and press **Pair**. "Stock for this location will come from that warehouse, and orders shipped from it will be marked shipped from this location."
3. **Unpair** stops it.

**How — link existing products (once, before the first push)**
1. Under **Link existing products**, press **Read products from Shopify**. "It only reads Shopify, nothing is changed there."
2. Press **Plan**. **Show lines** shows each Shopify product and the decision; **Download CSV** gives all of them.
3. Press **Apply links**. On a live store "Stock is sent right away"; on a store that is not live, stock goes out once at **Go live…**. Product details are not sent yet.
   - "It goes 500 at a time … Keep this window open. If it stops, press Apply links again and it carries on from where it stopped." **Stop** stops after the batch it is on.
   - A blocked line shows why. For example "several Shopify products point to one IMS item — make them one product in Shopify, then read again"; **Show lines** names the other Shopify products, and the CSV has them too.

**How — push product details**
1. Under **Push linked products**, press **Show what is left**. It lists brands and how many products are left.
2. Press **Send…** on a brand. Check a few in Shopify.
3. When they look right, press **Send all left (n)…**. On a store that is not live, **Send…** is greyed out — "sending starts only after Go live".
- "Sending pushes IMS product details (title, description, price, photos, tags, variants) to Shopify." They reach Shopify over the next minutes.

**Good to know**
- Products are switched on for a store on the product's Shopify card (see [Descriptions, photos, tags and the web shop](03-inventory.md#stock-descriptions)).

<!-- SCREENSHOT: set-shopify-1 · a store with Location pairs and Push linked products -->

<a id="set-qbo-connect"></a>
## QuickBooks — the connection
<!-- screen: settings.html · BUILD 2026-11-11 · set v18 -->
<!-- who: admin, accounting -->

**Admins and bookkeeping.** Most staff never need this page.

**What it is**
**Settings** › **QuickBooks** is the IMS connection to the QuickBooks Online company. While it shows **Connected**, IMS sends invoices, credit notes, payments, credits applied and refunds to QuickBooks (see [QuickBooks](01-sales.md#sales-quickbooks)).

**Who**
Everyone who opens **Settings** sees the state. Only an admin connects, reconnects, checks or disconnects: "Only an IMS admin can connect or disconnect."

**When the email comes — "[IMS] QuickBooks connection needs attention"**
When QuickBooks stops accepting the connection, IMS emails the IMS administrator once: "QuickBooks stopped accepting the IMS connection … Nothing is sent to QuickBooks until it is reconnected." The page then shows **Reconnect needed** and the **Last problem**.
1. An admin opens **Settings** › **QuickBooks** and presses **Reconnect**.
2. Sign in as an admin of the QuickBooks company and approve. You come back to the page.
3. "Just now: Connected to QuickBooks." The state shows **Connected**.
If it says something else — for example "The connect link expired or was already used. Press Connect again." — do what it says.

**What the page shows**
- **Company** — the QuickBooks company name, its ID, and **Production** or **Sandbox (test company)**.
- **Connected by** — who connected and when.
- **Approval good until** — "Each daily renewal moves it about 100 days ahead, so nothing needs doing while renewals work — press Reconnect only if the connection drops."
- **Check connection** (admins) asks QuickBooks now: "QuickBooks answered — …".

**Disconnect — stops all sending**
**Disconnect** signs IMS out of the QuickBooks company. "Nothing can be sent to the books until someone connects again." Do not press it to fix a problem — use **Reconnect**.

**Watch out**
- "The IMS stays tied to the first QuickBooks company it connects to, so records never point at the wrong books." Connecting to a different company is refused: "That is a different QuickBooks company from the one this IMS is tied to. Nothing was saved." **Untie company** is only for when the company itself really changed.

<a id="set-qbo-matching"></a>
## QuickBooks matching
<!-- screen: settings.html · BUILD 2026-11-11 · set v18 -->
<!-- who: accounting, admin -->

**Admins and bookkeeping.**

**What it is**
**Settings** › **QuickBooks matching** ties "each IMS record that will later go to QuickBooks … to one QuickBooks record — automatically by account number, name or SKU, or by hand. Once tied, the tie holds even if a name changes later. Nothing is sent to QuickBooks from this page."

**Who**
- It needs the QuickBooks key (`qbo`): "This page needs the QuickBooks key. Ask an admin to switch it on for you in Staff."
- At read you look only. At write you can **Refresh list**, **Match automatically**, **Find…**, **Change…** and **Unlink**.
- QuickBooks must be connected first (see [QuickBooks — the connection](#set-qbo-connect)).

**What is matched**
One row for each kind, with **IMS active**, **Matched**, **Not matched**, **In QuickBooks** and when the **List from QuickBooks** was last read:

| Records | Matched to QuickBooks | How |
|---|---|---|
| **Accounts** | Account | by account number |
| **Tax rules** | TaxCode | by name — sale and purchase rules share one QuickBooks tax code |
| **Payment terms** | Term | by name |
| **Payment methods** | PaymentMethod | fixed list — card payments use one QuickBooks method, pick it with **Find…** |
| **Customers** | Customer | by name |
| **Suppliers** | Vendor | by name |
| **Products** | Item | by SKU |
| **Freight, discount & account lines** | Item | by hand — Freight, Order discount, Surcharge, Freight discount, and account lines |
| **Services** | Item | by hand |

**How — match new records**
1. On the row, press **Refresh list** to read the latest list from QuickBooks.
2. Press **Match automatically**. "… matched now · … with no QuickBooks record · … need a choice".
3. Press **Review**. **To match** lists what is left. Press the QuickBooks record it belongs to, or **Find…** to search QuickBooks by name, SKU or ID and press **Match**.
- **Matched** and **All** show the rest. **Change…** picks another record, **Unlink** removes the tie — "Nothing changes in QuickBooks."
- "A record already tied to another IMS record cannot be picked until that one is unlinked."

**When a send stops with "… has no QuickBooks item"**
A send on **Integrations ▾** › **QuickBooks** fails, for example "IMS freight has no QuickBooks item — link "freight" to the Freight item under Settings → QuickBooks matching — nothing was sent".
1. Open **Settings** › **QuickBooks matching** and press **Review** on **Freight, discount & account lines** (or **Services**).
2. Find the row the message names and press **Find…**. Pick the QuickBooks item and press **Match**.
3. Go back to **Integrations ▾** › **QuickBooks** and press **Retry** on the failed row (see [QuickBooks](01-sales.md#sales-quickbooks)).
- An account line shows as `acct:` followed by the account code — the same as in the message. It appears in the list only after that account has been used once — on a sales order charge, on a credit note's other or restocking-fee line, or for money on account carried over from before IMS. Until then there is nothing to match.

**Good to know**
- **Products**: "To match" shows only products that QuickBooks has an item for with the same SKU. The rest "were never sold, so QuickBooks does not have them yet. The IMS will create them when they are first sent. Nothing to do for those." **Show them anyway** lists them.
- "Card payments go to QuickBooks under one method — Visa, Mastercard and Amex are not told apart."

<!-- SCREENSHOT: set-qbo-matching-1 · the kinds table with Refresh list, Match automatically and Review -->

<a id="set-qbo-supplier-lines"></a>
## QuickBooks matching — Supplier invoice lines
<!-- screen: settings.html · BUILD 2026-12-09 · set v22 · dk1 -->
<!-- who: accounting, admin -->

**What it is**
**Settings** › **QuickBooks matching** › **Supplier invoice lines** sets "The QuickBooks account for the lines of a supplier invoice that are not products, used when IMS sends the invoice as a Bill." There are three:
- **Charge lines** — "Freight or handling the supplier puts on its own invoice. Booked as a cost straight away — it does not change product cost. Carrier and customs bills stay under Purchasing → Charges."
- **Other lines** — "Lines on a supplier invoice that are neither products nor charges."
- **Rounding lines** — "Amount rounding on a supplier invoice or credit note — a few cents the supplier rounded differently, not tax. Sent with no tax (Out of Scope). Tax rounding goes with the tax, not here." Its list has no cost of goods sold accounts.

**Charge lines** and **Other lines** start on **_95_ Purchase Non Stock - COS**. "Product lines always go to Goods invoiced not received."

**Who**
- The QuickBooks key (`qbo`) at read: look only ("Only staff with the QuickBooks (write) key can change these.").
- The QuickBooks key at write: change and **Save**.
- The **Rounding limit**: only the `master` key at write.

**How**
1. Open **Settings** › **QuickBooks matching** and find **Supplier invoice lines**.
2. Choose an account for **Charge lines**, **Other lines** or **Rounding lines** and press **Save**. "Saved — charge lines now go to …". Under each line you see who changed it last, or "Not changed yet".

**Good to know**
- Only cost of goods sold and expense accounts that are switched on and linked to QuickBooks are in the list. An account already chosen that no longer qualifies shows "(current · not allowed)".
- "The tax on these lines is sent with them, so it is claimed back as usual."
- "Lines marked not payable are left out of the Bill." QuickBooks then owes the same as IMS (see [Record the supplier's invoice](02-purchasing.md#purch-invoice)).
- A change counts for Bills sent from then on. Bills already sent are not sent again.

**Rounding limit**
"Largest tax or amount rounding allowed on one supplier document" — ±0.05 unless changed (0.01 – 1.00). "A bigger gap between our total and the supplier's printed total means a line or the printed total is wrong — it cannot be put on a rounding line." To change it: type the amount, press **Save** and confirm. How it is used: [Record the supplier's invoice](02-purchasing.md#purch-invoice).

<a id="set-system-check"></a>
## System Check
<!-- screen: system-check.html · BUILD 2026-10-26 · sc v2a -->
<!-- who: all -->

**What it is**
**System Check** (**Settings ▾** › **System Check**) shows how IMS sees you. Everyone can open it.

**What it shows**
- **Signed in as** — your name, email and role.
- **Access** — your modes, your keys (read or write), the keys you do not have, and your warehouses.
- **Screens open to you** — every screen you can open, as links.
- **Google Drive** — start date, on or off, waiting and failed (see [Google Drive](#set-drive)).
- **Database connection** — whether IMS can reach its data.
- **Build** — the build tags (see [The build tag](00-getting-started.md#start-build-tag)).

**When**
When a screen or button is missing, or IMS does not open as it should.

**How**
1. Open **System Check**.
2. Take a screenshot of the whole page.
3. Send it with your question (see [Getting help](00-getting-started.md#start-getting-help)).

<!-- rulings: 150, 151, 166, 231, 232, 283, 330, 331, 332, 343, 493, 518, 521, 526, 534, 538, 555, 563, 564, 636, 668, 687, 692, 707, 708, 709, 713, 714, 715, 719, 720, 721, 722, 723, 725, 732, 738, 764, 777, 790, 791, 792, 811, 814, 815, 816, 830, 836, 847, 848, 852, 857, 859, 867, 868, 869, 870, 871, 872, 934, 945, 951, 961, 983, 1136, 1693, 1694, 1695, 1696, 1697, 1699, 1703, 1704, 1705, 1706, 1707, 1946, 1948, 1950, 2011, 2013, 2014, 2026 -->
