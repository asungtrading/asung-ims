# 12. Daily Reconciliation

<!-- sections 1-7 written (manual-gap-1) · one screen, recon.html · sections follow the order of the work: sales, money, card terminal, mark the day, look back -->

This chapter is for the people who check each day's sales and money: accounting and the managers who close the day. The screen is on **Sales ▾** › **Daily Reconciliation**, after **Credit Notes**.

<a id="recon-start"></a>
## Open a day
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b ; ims-auth.js · BUILD nav v30 -->
<!-- who: accounting, manager -->

**What it is**
**Daily Reconciliation** puts one day on one screen: what was sold, what money came in, whether the card terminal agrees with IMS, and whether someone has checked the day. It has four tabs: **Sales**, **Money received**, **Card terminal (TD)** and **Days**.

**Who**
- People with the `recon` key. The key is switched on person by person — admins and supervisors need it switched on too. Without it, the menu item does not show.
- The key can be read only. Then the screen shows the numbers, but not **Upload CSV…**, **Match selected**, **Unlink**, **Mark as reconciled** or **Reopen…**.

**How**
1. On **Sales ▾**, press **Daily Reconciliation**. It opens on yesterday.
2. Pick the day: the date box, **‹** (day before), **›** (day after), or **Yesterday**. Days after today cannot be picked.
3. Press a tab. The day stays the same when you change tabs.
4. **By payment** groups the invoices by how they were paid; **By number** lists them in number order.
5. **Refresh** reads the numbers again. **Print / PDF** prints the tab you are on.

**Good to know**
- The address keeps the day and the tab, so you can bookmark or send a link to the same view.
- The bar at the top of **Sales**, **Money received** and **Card terminal (TD)** says whether the day is reconciled (see [Mark the day reconciled](#recon-close)).
- Each table has its own **CSV** button. There is no Excel file — open the CSV in Excel.
- Counting the cash in the drawer and closing the card terminal are done as usual, away from the screen. This screen is where you check the result against IMS.

<a id="recon-sales"></a>
## Sales tab
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**What it shows**
Every invoice and credit note issued on the day, from all sources: **B2B**, **Asung Shopify**, **Aone Shopify** and **POS**.

| Card | Meaning |
|---|---|
| **Net sales** | Invoices minus credit notes issued this day — before tax and tax underneath |
| **Invoices** · **Credit notes** | How many, and their total |
| **Paid on the day** | Money on these invoices received on the same day — "another day" is money received on other days |
| **Still owed** | "on these invoices, as of now" |
| **Money received** | Every payment dated this day — the link opens the **Money received** tab |
| **QuickBooks** | How many documents match QuickBooks, how many to check, waiting, or not in QuickBooks |

**Sales by source and branch** gives each source and branch with **Invoices**, **Credit notes**, **Before tax**, **Tax** and **Total**, and a **Net sales** row. "Before tax includes freight, charges and surcharges — so it is not the product-only net sales in Analytics."

**Invoices and credit notes** lists each document: **Number**, **Customer**, **Customer reference**, **Source**, **Branch**, the amounts, **Paid**, **Credited**, **Still owed**, **Payments** and **QuickBooks**.

**Good to know**
- "A date in orange = money received on another day. "of $…" = one payment covering several documents."
- "Paid · Credited · Still owed are today's figures, so a past day shows payments that came in later too."
- Opening (carried-over) invoices and cancelled documents show in the list but are left out of the totals.
- An invoice with both a web order and a hand-entered order counts under the web store.
- The **QuickBooks** column shows each document: **✓ matched**, **amount differs**, **tax differs**, **not in QBO**, **waiting**, **failed**, **changed since sent**. Fix what is wrong there (see [QuickBooks — send invoices and credit notes](01-sales.md#sales-quickbooks)).

<a id="recon-money"></a>
## Money received tab
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**What it shows**
Every customer payment and refund dated this day — counter, office and web. Refunds are negative. Voided payments and opening balances are listed but left out of the totals.

| Card | Meaning |
|---|---|
| **Money received** | The day's total, the number of payments, and refunds if any |
| **Cards and debit** | Card and debit money by branch |
| **On account (not attached)** | Money not yet attached to an invoice — "not sent to QuickBooks until attached" |
| **Toward older invoices** | Money paid on invoices issued before this day |
| **Left out of the totals** | Voided payments and opening balances |
| **QuickBooks** | **OK**, or how many payments to check |
| **To check** | How many lines are in **Things to check** |
| **Changes to other days** | Payments corrected or voided today that are dated another day |

**Things to check**
A list of payments that may be wrong. Fixing a payment (**Void** or **Correct payment**) clears its line.

| Check | What it means |
|---|---|
| **possible duplicate** | Same customer, amount and reference within 3 days (same day only for references such as CASH or EFT). The other payment shows as "pair:" |
| **not the usual account** | A card, debit or cash payment went to a different account than usual for that branch |
| **not a card — in the card account** | A payment that is not card or debit went to the card terminal account |
| **card brand unknown** | The reference does not start with VISA, MC, AMEX or DEBIT |
| **method and reference disagree** | For example the method is Debit but the reference says VISA — the brand follows the reference |
| **QuickBooks** | Sending failed, nothing was sent, or QuickBooks no longer matches |

"Card payments are not checked for duplicates here — the same card is often used for several payments of the same amount. A card entered twice will show up when the TD terminal file is matched."

**The tables below**
- **By account** — account, method and branch.
- **Cards and debit by branch** — by brand (Visa, MC, Amex, Debit), for the bank feed transfer. The brand comes from the reference.
- **Who recorded** — who entered each payment, split into customers with payment terms and COD customers. A corrected payment counts under the person who first entered it.
- The payment list, in this order for each branch: cash, debit, Amex, MC, Visa, e-Transfer, cheque, direct deposit or wire — then web payments, opening balances and voided ones.

**Good to know**
- For web payments, the branch is the branch of the invoice they paid.
- A corrected payment shows its old line, greyed, under the new one.

<a id="recon-td-upload"></a>
## Card terminal — upload the TD files
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**What it is**
The **Card terminal (TD)** tab checks the card terminal's settled transactions against the card and debit payments and refunds recorded in IMS. First, upload the day's TD file for each terminal.

**How**
1. In TD Merchant Insights, open **Transaction Search** and **Export** the day — one file per terminal.
2. On the **Card terminal (TD)** tab, press **Upload CSV…** and pick the files. You can also drop the CSV files on the screen.
3. The **TD settled transactions** table shows each terminal: **Branch**, **Status** (**uploaded** or **not uploaded**), **Lines**, **Amount** and **Uploaded**.

**Good to know**
- Only the last 4 card digits are kept. The full card number never leaves your computer.
- "Uploading the same file again only changes lines that differ." Upload again if a file was incomplete.
- A branch whose file is not uploaded is left out of the matching: its IMS card payments show "TD not uploaded — waits for this branch's TD file", and its difference shows **not uploaded**. It is not counted as a problem.
- With no file at all, the cards say "upload the TD files first".

<a id="recon-td-match"></a>
## Card terminal — matching
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**What it is**
IMS matches each TD line with an IMS payment by branch, the last 4 card digits and the amount — the same day first, then up to 3 days before or after. Sales match card and debit payments. Returns match card and debit refunds.

**The cards at the top**
- **TD file** — how many terminals are uploaded, and which are missing.
- **TD lines matched** — for example "18 / 19". "every TD sale and return is matched" when all are.
- **IMS card payments / refunds not in TD** — IMS lines with no TD line. "a card entered twice shows here".
- **Card totals TD − IMS** — **match** or **differ**.

**Card totals by branch**
"TD sales and returns against IMS card and debit payments and refunds dated this day (returns and refunds negative)". Each branch and brand shows **TD lines**, **IMS payments**, **TD**, **IMS** and **TD − IMS**. Both sides are net — a refund lowers the total on both sides, so a day with a matched refund still shows 0.00.

**TD lines** — the status of each line

| Status | Meaning |
|---|---|
| **matched** | One TD line, one IMS payment |
| **split card** | Several TD lines on the same card add up to one IMS payment |
| **one swipe, several payments** | One TD line covers several IMS payments (one card, several invoices) |
| **other day** | Matched with a payment up to 3 days away |
| **matched by hand** | Someone matched it (see below) |
| **no match** | No IMS payment or refund found |
| **not a sale or return** | Another kind of TD line — not counted |
| **no last 4** | The IMS reference has no last 4 digits to match on |

A TD return or an IMS refund adds **(refund)** to the status — for example **matched (refund)** or **no match (refund)**.
Some lines also carry a note: **date differs**, **card type differs**, **picked by account**, **several possible**, **amount differs**, **payment voided**.

**IMS card payments and refunds with no TD line**
IMS card and debit payments and refunds that no TD line matched. "Every IMS card payment and refund has a TD line." when the list is empty.
A line here usually means a card payment entered twice in IMS, or a wrong amount or last 4 digits in the reference.

**How — match by hand**
1. Tick the line(s) in **IMS card payments and refunds with no TD line**.
2. Tick the TD line(s) that go with them in **TD lines** — only lines with **no match** have a tick box.
3. Press **Match selected**. "payments go with TD sales, refunds with TD returns."
4. If IMS says "Can't match these", read the reasons — nothing was saved.
5. If IMS says "Please check: …", read the warnings and press OK to "Match them anyway?".
6. To undo, press **Unlink** on the TD line. "The lines go back to unmatched (the record is kept)."

**Good to know**
- You can match one TD line with several payments, or several TD lines with one payment — "not several with several."
- Only card and debit refunds are matched with TD returns. A refund given in cash or by e-Transfer is not a card refund and never shows here.
- An account does not stop a refund from matching. A card refund recorded in another account still matches its TD return.
- The matches are worked out again each time you open the day, so the same day always shows the same result.

<a id="recon-close"></a>
## Mark the day reconciled
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**What it is**
When you have checked a day, mark it reconciled. IMS saves the day's main numbers at that moment. If they change later, the day shows what moved.

**How — mark**
1. Open the day. The bar at the top says **not reconciled** and, for example, "TD 2/2 uploaded · To check 0".
2. Type a **Note** if part of the day is not finished — for example "Edmonton TD file comes tomorrow".
3. Press **Mark as reconciled**. The bar shows **reconciled**, by whom and when.

**When the numbers change later**
- **changed since — money** — sales, money or card totals are different from when the day was reconciled. The table opens: **What**, **When reconciled**, **Now**.
- **notes changed since** — only checks or TD notes are different (for example a QuickBooks state, or a match). Shown lighter — the money is the same.
- "to mark the new numbers, Reopen then Mark as reconciled again".

**How — reopen**
1. Press **Reopen…**.
2. Type why. "A reason is needed — nothing was changed." if you leave it empty.
3. Check the day, then press **Mark as reconciled** again.

**Good to know**
- A day is reconciled once. To save new numbers, **Reopen…** then **Mark as reconciled**.
- Nothing stops you marking a day with warnings or a missing TD file — write it in the note.
- You can mark today. Payments added later show as "changed since".
- **Earlier reconciliations of this day** keeps every past mark and reopen: who, when, the note, the reason and the money received then.

<a id="recon-days"></a>
## Days tab
<!-- screen: recon.html · BUILD 2026-11-30 · rc v5b -->
<!-- who: accounting, manager -->

**What it shows**
One row per day, newest first — the last 60 days to start.

| Card | Meaning |
|---|---|
| **Reconciled** | Days marked reconciled, of all the days shown |
| **Changed since reconciled** | "open the day to see what moved" |
| **Not reconciled yet** | "days with invoices or payments" not yet marked |

Each row: **Day**, **Status** (**reconciled**, **changed since**, **open**), **Net sales**, **Money received**, **TD − IMS**, **Not in TD**, **To check**, **Reconciled** and **Note**.

**How**
1. Set the two dates and press **Show** — up to 93 days.
2. Press a day to open it.
3. **CSV** downloads the rows shown.

**Good to know**
- "numbers are as of now" — a row shows today's figures for that day, not the figures when it was reconciled.
- ""Not in TD" and "TD − IMS" count only branches whose TD file is uploaded."

<!-- rulings: 1511, 1587, 1588, 1589, 1590, 1591, 1592, 1593, 1594, 1595, 1596, 1597, 1598, 1599, 1605, 1606, 1607, 1612, 1614, 1615, 1616, 1617, 1618, 1733, 1734, 1735 -->
