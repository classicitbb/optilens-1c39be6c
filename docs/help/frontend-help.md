# Frontend Help Docs

## 2026-12-22 — Rx jobs priced by the server at checkout

If checkout says the price of an Rx order has changed, the customer opens it from the cart (pencil) and saves it again so it picks up the current price. If saving an Rx order that is already on an order says the change alters its price, staff make the change in Orders → Rx. An Rx order with a lens that has no price on the account still goes through at no charge with the "price to be confirmed" hold.

## 2026-12-17 — Checkout price check and sign-in-only guide text

To change the wording of a sign-in-only guide, update that guide's record in `gated_guide_content`; the page file does not contain the text. If checkout says an item's price has changed or the item is no longer available, the customer removes the line and adds it again so the cart carries the current price.

## Walk-in payments: selected B layout — 2026-11-26

The actual admin page now opens New payment in a compact modal with one form surface, four selectable collection methods and one explicit submit action. Optional fields collapse under More details. The register fills the available shell height; only the record viewport scrolls, with sticky headings and right-side actions. Customer, email, order reference, amount, method, status, dates, matching, reason and payment reference have separate compact columns. Existing staff access, signing, send, cash and settlement handlers remain in use. Reads now include all origins, including cash and direct card, limited to the latest 100 records and labelled as such. Receipt buttons open the existing settled receipt. Match payments opens the existing matching tool. No persistent drafts, email-delivery repairs, schema, auth changes or deployment are included.


Layout B was selected for further review. New payment and draft continuation now use a native modal popup over the register; Save draft closes it. Escape and the close button dismiss it, with native focus restoration. Browser checked opening, draft resume/save and Escape. Sample-only behavior remains unchanged.

## 2026-11-26 — Review the payment design locally

Start `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`, then open `/admin/finance/walk-in-payments?design=1&variant=A`. Use the bottom arrows to compare layouts. Try Continue on the sample draft, Save draft, Requests, Receipts and Details. Reset demo restores the sample rows. Nothing sends, persists or charges.
## 2026-11-26 — Public search, retailers and contact

These changes are live on the Classic Visions website in release 0.39.0. Session-expiry draft recovery and order/payment changes are not included.

Type at least two characters to see matching site pages. If there are no matches, shorten the phrase, clear the search or browse lenses and retailers. Ask Iris for further help when connected. Loaded retailer listings stay searchable offline; telephone links remain available. Contact requests require the marked fields and a valid reply email. Correct the inline error, review the request and choose Confirm & send. Keep the form open during a slow send. If confirmation fails after a connection loss, call the team to check whether it arrived before sending again. No new reload-safe draft saving is provided. Local review gallery and implementation boundaries: `docs/public-website-states.md`.

## 2026-11-26 — Dependency security maintenance (local)

No customer workflow changes are included in this security maintenance. Dependency validation uses the existing npm clean-install, audit, lint, test and build commands; no sign-in or access setting changes are required.

## 2026-11-13 — Sections inside sections in Atlas (pending release)

Hover a section, open its **…** menu and choose **Add subsection**, type a name and press Enter. To move an existing section inside another, drag it onto the middle of that section. Drag it onto the top or bottom edge of a section to place it beside that section instead, or choose **Move to top level** from its menu. Deleting a section keeps its subsections and pages; they move to the top level. If an action fails, the message now says why.

## 2026-11-06 — Contact to customer through guided outreach (pending release)

Open CRM → Outreach workspace, choose a contact, write a brief, assign an owner and date, then save. Write/paste the email, resolve the quality warnings and approve it. Review and Send in company email, or open your mail app and explicitly confirm after sending. Keep the follow-up date, check conversation history and record the reply/next action. Assign a colleague in Plan outreach or use Ask Iris to prepare help for review. No reminder sends automatically. Full walkthrough: docs/crm-outreach-workspace.md.

## 2026-11-02 — Paste Markdown into wiki pages (pending release)

Choose **Edit**, click the page body and paste Markdown. Headings, tables, lists and inline formatting become editable page content. Review the page, then use **Update** or **Publish**. Paste with Ctrl/Cmd+Shift+V for literal text; a code block also preserves Markdown characters. One Undo removes the entire paste. Existing page content is not automatically reformatted.

## 2026-11-01 - Hiding salary figures

On **Finance → Payroll** runs, **Finance → Income tax**, an employee's Compensation, Pay items, Tax and Notes tabs, and on **/me**, pay figures and HR notes are blurred until you click **Show figures**. They stay visible for 30 seconds (the button counts down) and then blur again; click **Hide** to blur them sooner. To edit pay or a note, show the figures first.

## 2026-11-01 - Verify email

Open a contact, go to the **Email** tab and click **Verify email**. Each address shows Verified, Catch-all (the mail server accepts anything, so it cannot be confirmed), Invalid or Unknown. Addresses checked in the last 90 days are skipped. This does not send anything.

## 2026-11-01 - Outreach warnings and persona badges

**Outbox.** If a draft shows an amber warning (for example "No clear ask" or "Contains banned phrase"), edit it until the warning clears. The warnings guide you; they do not block sending. **Pipeline.** Each contact card has a small persona badge. Hover it to see why the contact got that persona and what to lead with.

## 2026-10-30 - Leave, income tax and editing payslip deductions

**Leave.** Open **Finance → Leave**. **Record leave** adds leave for anyone (ticked "Record as approved" by default); requests waiting for a decision are on the Requests tab with Approve and Decline. **Balances** shows vacation available and other leave taken this year. **Settings** holds the leave types: entitlement by years of service (e.g. `1:15, 5:20`), carry-over limit, whether pay continues, and notes; and the policy (balance tracking start, working days). The defaults follow Barbados law. On an employee's **Leave** tab, add an opening balance for leave owed before tracking started. Unpaid and NIS-paid leave is taken off that month's pay when the payroll run is created or recalculated.

**Income tax.** **Finance → Income tax** lists each employee's estimated tax for the year, PAYE withheld and the expected refund or amount owed. Open an employee's **Tax** tab to enter pay and PAYE from months paid before the app, and claims such as trade union dues, a medical examination (40+), charitable gifts or a non-earning spouse. "Ways to pay less tax" shows reliefs not yet claimed and roughly what each saves.

**Editing deductions.** On a draft payroll run, open a payslip and click the pencil next to NIS, PAYE, the R&R levy or a recurring deduction to type a different amount. Edited lines say "edited" with the calculated figure; the reset arrow puts the calculation back. NIS, PAYE and R&R are rounded to the nearest dollar.

**Contacts and notes.** On an employee's Profile tab, link a CRM contact or create one from their details. Contacts linked to employees, customers, orders, tickets and similar records can't be deleted; archive them instead. Employee notes have a pencil to edit them.
## 2026-10-30 - Confirmation dialogs

When you delete, revoke, release or cancel something in the admin, a confirmation box now opens inside the page. Click the highlighted button to go ahead, or **Cancel** (or press Esc) to back out. Doc Studio asks for names and links in the same kind of box.

## 2026-10-30 - Payroll in Finance

Open **Finance → Payroll** and click **New payroll run**, pick the month and pay date. Each active employee with a monthly salary gets a payslip showing NIS, PAYE, R&R levy, other deductions and net pay; totals and the remittance due date (15th of the next month) are at the top. Click an employee to see their payslip lines and add one-off items such as a bonus while the run is a draft. Change someone's pay or pay items, then click **Recalculate**. **Approve** locks the run and reduces loan balances; **Mark paid** once the money has gone out. R&R levy exemption is a tick box in the employee's Job details. **Delete draft**, **Approve** and **Mark paid** each ask you to confirm in a dialog first.

## 2026-10-29 - People (HR) in Finance

Admins and office admins open **Finance → People** to list staff, filter by status or department and add an employee. Each profile has tabs for personal and job details, pay (saving a pay change closes the previous rate the day before), recurring pay items, how net pay is split between accounts, IDs & bank (hidden until you click **Show details**, which is logged) and HR notes (HR-only or shared with the employee).

## 2026-10-28 - Repair an admin stock order and identify captured patients

In **Admin → Rx & Stock Orders**, open a staged or failed internal stock order with **Edit**, correct its patient/order reference, items or instructions, then submit it. When automatic Gatekeeper delivery is off, return to the workspace and release it there. A **Delete blank** action appears only for empty, unsent internal stock orders with no additional invoice. Website checkout orders and orders already sent to a lab cannot use these actions. Rx capture lists show the detected patient name above the customer account.

## 2026-10-22 - PDF and spreadsheet previews

On a computer, PDFs now open in your browser's own viewer, so you can search, print and use page thumbnails. On phones and tablets the existing page-by-page viewer is used. In admin email, open a CSV or Excel (.xlsx) attachment to see it as a grid; click a sheet tab at the bottom to switch sheets. On helpdesk tickets, click a CSV or Excel attachment to preview it. Previews show the first 200 rows and 40 columns; download the file for the rest. Older .xls files can only be downloaded.

## 2026-10-22 - CI repair

No visible change for staff. The Rx Orders workspace still opens on At lab, and sign-in through the OAuth broker keeps working on the hosted site.

## 2026-10-20 - Alert sound and fresh stock

Open the admin bell for Alert sound: On/Off and Test ding dong. Browsers need a click/key interaction before sound can play. Tabs sharing the same origin/browser coordinate the sound with a six-second cooldown. Separate devices/private profiles are independent. Stock grids recheck the database when opened, on return/reconnect and every eight hours while open; browser throttling can delay timers. The portal list loads account details when you select an account.


Lead summary email (2026-10-20, local source): when a trade account, price list or portal signup request arrives, the owner email lists what the person told us, fit, history, a suggested next move and a reply-by time, with one-tap reply, WhatsApp, CRM and approval links. Portal signups now create a CRM lead and ticket as well.

Portal settings (2026-10-20): use the switches to enable or disable each feature. Beside Assigned pricelist, Edit opens that selected list; choose a list first if Edit is disabled. Existing accounts keep their settings. New-account all-off defaults are pending the database migration. Pricing and statements still need their access tags.


Doc Studio shortcuts (2026-10-20, local source): the dashboard tile opens your last used Studio section and shows direct section buttons like other applications. Your recent sections appear first; further tools remain available inside Studio. Links open the selected section directly, including Invoice/Quotation. The outer workspace panels and shared admin header have square corners at all screen sizes; inputs and action buttons retain their existing styling. No publication from this change.


Local development data (2026-10-20): signed-in localhost development sessions can use the same authorized Supabase queries and live invoice reads as the hosted app. Open the app through npm run dev; the local proxy is automatic across loopback ports. Existing account permissions and private connector availability still apply. Import creates a local draft for review; Save remains a separate action.


Doc Studio invoice import (2026-10-20, local source): open Billing, select Invoice or Quotation, enter the Innovations invoice number, then choose Import invoice. If prompted, choose its account under Fill from customer and retry. Review customer details, lines, total and source notes, then Save. The original Innovations invoice is unchanged. Imported invoices retain their Innovations number; quotations use a Doc Studio number. The private connector must be online.


Stock entry/pickers (2026-10-19, local source): the Stock Order Builder link now starts the shared form with Stock / supplies selected; switch Order type to Rx when needed. Choose lens material, design and colour in any order, then add quantities from the power grid. Menus float outside the scrolling area and selected choices are distinct in light/dark mode. Existing saved-stock links still reopen their editor. Save draft and Submit remain explicit actions.

Integrated admin stock form (2026-10-19, local source): choose Stock / supplies order, enter a required patient/name or tracking reference, and optionally enter PO/instructions. Add supplies/services opens the category browser for items on the selected account's catalog; Add stock lenses uses vision/eye toggles, searchable material/design/option choices, then actual powers. Pair quantities mean pairs; right/left quantities mean individual lenses. Services are published addon products in the same browser, so there is no separate service order type. Scan accepts USB/handheld or typed SKU/OPC input (no camera). Review does not save; Save draft persists, and final Submit saves/releases to Innovations. Changing account clears local lines. Source only; no production publication from this change.

Selected stock prototype (2026-10-19): only the preferred form remains, styled like the admin site. The top panel contains Patient / order reference, optional PO and optional special instructions without a title or helper text. Fields sit on one desktop row and wrap on smaller screens. Supplies, lens selection, scanner and review remain in this same form; no layout switcher or preview tabs remain.

Stock prototype refinement (2026-10-19): the preferred Rx supplies preview opens first without the duplicate supplies card. Choose vision and eye supply using toggles. Type in any lens selector first; the other lists narrow to compatible choices. The compact store-style matrix has descending power axes, rounded quantity cells and Clear grid. Add selected powers places them in the simulated order lines.

Stock / supplies prototype (2026-10-19, local review): use the demo account menu to try stock-and-supplies, supplies-only, lenses-only or no-pricing scenarios. The selected form is the only layout. Enter a patient name or order reference, optionally a PO and instructions, then browse supplies or choose lens material/design/option to reveal the power grid. Pair quantities are pairs; right/left quantities are individual lenses. Scanner sample code `2817201` adds cleaner. Save/review/sync are simulations and refreshing clears the order. The prototype does not change the website forms.

Rx menu alignment (2026-10-17, local source): the left account menu stays directly below the account header, matching other account pages. Scroll within the Rx form to move its content independently.

Rx uncut supply (2026-10-17, local source): choosing Uncut Rx lenses fixes Frame supplied by to Uncut. Choose Full glaze to use the normal frame-supply options. The short introduction now scrolls away; Rx Order Form remains visible above the form.

Portal Rx scrolling (2026-10-17, local source): scroll inside the form below Rx Order Form. Its order controls and steps stay at the top; the desktop quote remains on screen. A long quote has its own scroll area. Step buttons leave the destination below the pinned controls. Phones keep the fixed total and submit controls.

Pricelist education (2026-10-17, local source): click or press Enter on a design name to compare its traits and open the site's lens guide. Escape or clicking outside closes the popover. Hover or keyboard-focus Clear, Transitions, Photochromic, Polarized or UV420 headings for a short explanation.

Pricelist tablet display (2026-10-17): tap a price to keep its compact details open; tap it again, tap Close, or tap outside to dismiss. Currency choices include EUR and XCD (Eastern Caribbean dollar). An estimate label means the existing indicative rate is in use; a configured rate replaces it. Converted retail display values are saved in the currently selected currency only when you press Save.

My Orders invoice totals (2026-10-17, local source): open an invoice from lab orders or a delivery item to see Total (BBD) beneath its itemized amounts. A dash means at least one line amount is unavailable; the total is the sum of those lines.

Pricelist lens handoff (2026-10-17, local source): hover or tap a matrix price (or press Enter on it) to see the order form's exact lens names and retail-price pencil together. The popup shows the one lens selected in the pricelist editor; unrelated lenses at the same price are excluded. An unresolved mapping offers help rather than a substitute. Start Rx order is offered to linked Rx-enabled customers and opens a new draft with the lens selected and current account pricing. Fill in the patient, prescription and frame details; normal autosave applies. Customers without Rx ordering retain Request a quote. The popup keeps a 16px screen gutter on phones.

Rx/pricelist annotations (2026-10-17, local source): use Print order beside Save as draft to print current entries. Hover or keyboard-focus a matrix price to see its lens design, material and colour/treatment; dashes explain possible reasons for an unoffered combination. Once a full quote is visible, enter the selling price in BBD to estimate gross profit and gross margin. Use the lens order amount on the same tax basis as the quote; frames and other costs are excluded. The selling-price estimate is not saved or sent, although ordinary form fields still autosave.

Homepage wording (2026-10-17, local source): the trade lens index reads "Find the right lenses and coatings for your customers." Patient categories read "Vision correction options" and "Lifestyle lenses and treatments"; the FAQ introduction addresses you and your optician directly.

Atlas local source (2026-10-08): repaired browser preference synchronization and per-user sidebar isolation; width stays through Update/reload. New generated identifiers and explicit shared links remain stable through renames. Shared published pages require website sign-in, permit forwarded links, and record administrator-visible account/page/version/time access. Draft/unshared/inactive/locked/secret pages are denied by the audited RPC. Sharing migration and frontend are not released; see docs/agent/HANDOFF.md.

CRM follow-up (2026-10-07, local source): contact Places lookups now use Places API (New) searchText and details endpoints, header credentials and explicit field masks. Business-name similarity is scored separately from location search context; ambiguity thresholds stay intact. Manual research combines Google Places listing details with OpenAI cited web sources when configured, records one attempt per provider, and shows unavailable/failed providers alongside successful results. Google errors count as failed enrichment rather than Nothing new found, including responses from older deployments. Scheduled enrichment remains Google-only. Deployment, Places API (New) enablement/key restrictions and billable live lookup verification remain pending; no Google configuration or credential changes were made.

## 2026-10-15 — Email Previews resend (local source)

Settings → Email Previews → Email delivery status: choose Resend beside a message that did not arrive. Edit Send to if the address was wrong; tick the contact checkbox to correct it in the CRM as well. Resend is unavailable for emails with attachments and for emails sent before this feature was deployed.

## 2026-10-07 — Lead Finder CRM matching and follow-up (local source)

In Lead Finder each result shows its CRM match and why. Use Link existing contact when the CRM name differs, or Mark current customer for a business with no contact. Set Connection strength and, if needed, Needs follow-up (owner defaults to you) before Save to CRM. Turn on Show current customers to see excluded ones; Unlink or Unmark fixes a mistake.

## 2026-10-07 — Contact public research

Save the contact's name/company/location before selecting Research public web. Once the updated function is deployed, results come from OpenAI web search. Open each source to review its match; AI suggestions may refer to similarly named businesses. Add email changes only the editor draft. Save persists it. Missing server configuration and the shared daily limit are surfaced as errors.


## 2026-10-07 — Doc Studio recipients, signatures and labels

In Send email, open Contacts and search a name or address. Selection updates To immediately; outside click, focus loss and Escape close the list. In Signature, Copy signature retains links, Copy image preserves appearance, Download PNG/HTML supplies a fallback, and Add to email draft appends it to your draft. Save person reuses the file manager. In Ship Label, select Customer label to omit shipping information; headings remain editable. See docs/doc-studio-signature-compatibility.md for client setup and publication limits.

## 2026-10-07 — CRM contact editor

Type a company name in Parent Company; Enter selects the first filtered result and arrow keys move the highlight. Escape cancels the search. Separate email addresses with commas, semicolons or colons; put the primary first. Save keeps the editor open, while Save & Close closes after persistence succeeds. Save before Research public web: it uses stored contact details. Check the linked source and identity before adding a suggested email, then Save the draft. Find business details fills blank fields from Google Places and always adds a written market-intel profile with source links under the existing Notes, which you keep with Save. Select contacts in the list and choose Add market intel to notes to save it to up to 25 contacts at once. Website edits currently do not write back to Innovations.

## 2026-10-07 — Admin attention dropdown

Click the amber attention count beside the notification bell to see items needing attention. Click an item or Open Help Desk to open the work. Close the panel with X, Escape or a click outside it; the count remains until work is handled. Use Snooze for the existing timed pause.

## Iris wiki formatting

Iris replies and proposals show formatted text. Accept preserves headings, bold, bullets, checklists, tables and code in the page draft. Update remains a separate publishing step. Existing drafts that already contain literal Markdown need to be regenerated or reformatted.

## 2026-10-05 — Using Atlas

- Open **Atlas** from the launcher (or `/atlas`). Pick a space in the sidebar header: **Wiki**, **SOPs** or **Website**. Ctrl+K searches every page by title and text; it also exports the space (zip of Markdown and JSON) and runs an import dry run.
- **Website** shows a table of entries. Use the tabs, the **Table / Board / Gallery** switch, the status filter, sort and search. Click a row to open the side peek; **Open as full page** gives the full editor. Tick rows for bulk **Publish**, **Move to draft** or **Archive**; a page that fails the publish checks is listed by title and not published. On the Board, drag a card to **Published** (it snaps back if it fails the checks).
- In the Wiki sidebar, hover a section to rename or delete it, or add a page. Deleting a section keeps its pages, which move to the top level.
- **Ask Iris** (Ctrl+J, the sparkle in the top bar, or the selection toolbar) to summarize, make a checklist, find related pages, draft an FAQ entry, improve or shorten selected text, or ask a question. Iris shows a proposal: **Accept** adds it to the page draft, **Discard** drops it, **Try again** asks again. Offline, Iris pauses and you can keep writing.
- To install Atlas as its own window, use the install icon in Chrome or Edge's address bar while on an Atlas page.

## 2026-10-05 — Writing in the wiki workspace

- Open **Knowledge → Wiki**. Use the sidebar to open, add (+), rename, duplicate, move or archive pages; drag a page onto another to nest it, or between two pages to reorder. Archived pages are in **Trash**, where **Restore** brings them back.
- Press Ctrl+K to search page titles, text and website content. Ctrl+J opens the Iris panel and Ctrl+\\ hides the sidebar.
- Choose **Edit**, then type `/` to insert a block, `@` to mention a page, person or date, or select text for formatting and colour. Use the grip beside a block to drag it, or click it for Turn into, Colour, Duplicate and Delete.
- Pages save automatically a moment after you stop typing (the top bar shows Saving…, Saved or Autosave failed). Edits to a published page are kept as an unpublished draft; the page shows **Unpublished changes** with **Update** and **Discard changes**, and visitors keep seeing the published version until you update. Page settings apply straight away. The slug is locked while a page is published so links keep working. Tab and Shift+Tab nest and un-nest list items. **Page history** in the right panel lists the saved versions of the page and can restore an earlier one. Publishing is blocked while the page has an unsupported block or a placeholder build version.
- Favorites, page icons, covers and full width are remembered in this browser only.

## Dismiss the Doc Studio email status bar

Use the close button beside **View details** to hide the current bar for this tab session, including reloads. A changed delivery status or new send attempt shows it again. Email delivery details remain available under Settings > Email Previews.


## 2026-09-30 — Preview toolbar (pending release)

At narrower widths preview controls flow onto additional rows. Save, Save as, Rename, Share and Delete retain their tooltips and accessible names; their icons render without the external icon font. Export labels remain readable and save-status text wraps.

## 2026-09-30 — Letterhead polish (pending release)

Choose Gold rule, Teal rule or No rule above document type. Comfortable is recommended for correspondence; Compact reduces paragraph gaps. Choices follow saved letters and Word exports. The footer keeps one light separator. Multipage print repetition is not yet verified.

## 2026-09-26 — Completing an Rx order

- Press Enter through first name, last name, then the optional order reference. The patient panel stays open until you move into Frame & measurements.
- Click a completed panel's labelled summary to reopen it. Frame and lens summaries show the field names above each value; a selected standard or traced shape has a small preview.
- In Prescription, correct the listed issue if the next panel stays locked. Prism cannot exceed 10Δ. A fitting height above the frame's B measurement blocks the order; a height within 3 mm of B is allowed with a warning to check it.
- For Chemistrie, choose one Sun lens category (solid, mirror or gradient), a listed power for Blue or Reader clips, or the fixed Night Drive lens. Magnet colors are Silver, Gold and Gunmetal.

## 2026-09-11 — Safer price, lab-status, shipment, and support actions

- When editing a pricelist, changing only its name or selecting **Save** with unchanged adjustments does not touch line prices. If a percentage changed, **Preserve manual prices** is selected by default. Use **Replace all line prices** only when every price in the affected sections should be rebuilt.
- Gatekeeper delivery and status refresh stay off until an administrator reconnects with a production PIN and enables them. During an outage the last known status remains visible and the next refresh is delayed automatically.
- On a shipment, choose a supplier at any time. Existing Type and Commodity entries are retained; blank fields may be suggested from that supplier's most recent shipment.
- A support request is created before image uploads begin. If an image is too large, unsupported, over the five-file limit, or fails to upload, open the created ticket and add the missing image there rather than submitting another request.

## 2026-09-04 — Walk-in payment customer email and receipt printing

- In **Settings → Walk-in Payments**, staff can enter a customer email address when taking a walk-in payment.
- Once the payment is approved by Scotia, a receipt email is automatically sent to the customer.
- A prompt appears asking whether you would like to print a physical receipt. Select **Print receipt** to open the print dialog, or **Not now** to dismiss.
- The completed payment card displays the email address and provides buttons to print the receipt or resend the receipt email.

## 2026-09-04 — Payment activity and saved cards

- Administrators can open **Settings → Payment Activity** to confirm whether a Scotia card payment was successful, declined, or had an error. The page intentionally does not show card or bank-response details.
- When paying a statement by card, select **Save this card securely for future payments** before continuing to Scotiabank. The card is saved only if the bank approves the payment; full card details and CVV are never stored by Classic Visions.

## 2026-08-27 — Keeping contact details up to date

- Contacts are topped up automatically overnight. Blank website, phone and address fields are filled from the business's public listing; anything already filled in is left alone.
- When a public listing disagrees with what is stored, the Copilot raises an approval card showing the current value, the proposed value, the source link and a confidence score. Select **Apply fields** to accept it or **Reject** to dismiss it — a rejected finding is not proposed again.
- To run it yourself: open a contact and select **Enrich from public web**, use **Leads → Bulk Actions → Enrich All**, or ask the Copilot to "enrich <business name>", "what enrichment is pending?" or "queue those for approval".
- Country is always sent for approval rather than filled in, because every contact starts with Barbados as its stored country and that default cannot be told apart from a deliberate entry.

## 2026-08-27 — Choosing a microphone and asking the Copilot what it can do

- In the floating Copilot, select the chevron beside the microphone to choose an input device. The active device is ticked, and the bar beside the microphone moves while it is picking up sound.
- Turn on **Hold to record** to record only while the microphone button is held. Both the device choice and this setting are remembered on your browser and apply to the full Copilot console as well.
- If a remembered microphone is unplugged, the Copilot switches back to the system default and tells you.
- Ask the Copilot what it can do — for example "what can you change on this page?" or "where is this data from?". It knows the modules, pages and data sets of OpticAdmin and will offer to do the work rather than describe the manual steps.

## 2026-08-22 — Using the updated customer portal

- In the Rx form, patient names are normalized to uppercase in the completed-section summary. Staff-only settings stay in the page header; the sticky order toolbar contains order actions only.
- Portal Copilot CRM evidence and inference remain visible inside each action card. Select **Approve** to create the reviewed follow-up task; preparing the suggestion alone creates no CRM work.
- Select **Preview** on Saved Drafts for a quick read-only view; choose **Continue** or **Restore** only when you want to edit or return items to the cart.
- Select a lab-order row to review its received date, promise date, status and available invoice total. Prices shown there are Barbados dollars (BBD); web-store/cart prices are US dollars (USD).
- Use the divider control to collapse account navigation to icons; hover or focus an icon to see its destination.
- Select **Help** again to close the assistant. The history icon opens saved chats in the same panel; drag the desktop panel header to move it.
- Microphone dictation fills the composer for review and editing. Enter sends; Shift+Enter adds a line, and the composer scrolls after six lines.
- Cards saved during checkout appear under **My Profile → Saved payment methods**. Edit their saved details or remove them there; new cards are added only through checkout.
- Shipping and billing addresses appear under **My Profile → Saved addresses**. While editing a profile contact field, press Enter or select the checkmark to apply it.
- In Portal Copilot, click the microphone once to begin recording and again to stop. Wait for **Transcribing…**, then review the punctuated text and confirm it before sending.

## 2026-08-18 — Downloading a statement PDF

- Open **My Account → Statements** and use the authenticated statement link. PDF download requests are authorized against the signed-in customer account and do not expose private storage credentials.

## 2026-08-15 — Saving a stock quotation

- Build the stock order, wait for the automatic draft save, then select **Save as quotation**. The saved quotation opens in DocStudio for the document workflow.
- A product price follows the selected account's pricelist, Retail fallback, then the published catalog. If none applies, an editing staff member must enter a non-zero manual price and explain why.

## 2026-08-14 — Reviewing Copilot CRM suggestions

- In **Admin → Portal Copilot**, enter **Scan CRM for lapsed buyers and qualified follow-up opportunities**.
- Review the source evidence separately from Copilot's inference, plus the priority, due date and recommended next action. Edit the internal task if needed.
- Select **Approve** only when it should become live CRM work. Rejecting leaves the CRM unchanged; the scan never creates an opportunity automatically.

## 2026-08-14 — Using multiple Portal Copilot chats

- Select **New chat** to open a separate conversation. Start as many as needed; each appears in the **Chats** sidebar after creation.
- Select any chat in the sidebar to restore its messages and associated ERP approval cards. Starting or switching chats does not delete earlier work.
- A new chat is titled automatically from its first command or attachment note.

## 2026-08-13 — Portal Copilot ERP rollout

- Open **Admin → Portal Copilot** and enter **Roll out portal access to all ERP customers**. Voice input must be reviewed and confirmed before the workflow can prepare actions.
- For voice input, press and hold **Hold to talk**, approve microphone access if Edge asks, continue holding while speaking, then release to review the transcript.
- Review the live summary and each action. Correct editable email or follow-up details, then approve invitations individually; rejecting an action records the decision without provisioning access.
- A partial-failure badge means the portal account exists but the invitation email was not queued. Resolve the email issue and use retry; do not create a second account manually.
- If the page reports that Copilot storage or the Edge Function is unavailable, deploy the Copilot migration and functions before using the workflow.

## 2026-08-12 — Releasing an order through Gatekeeper or Innovations

- In the Rx and Stock Order forms, choose the transport at release time. A Gatekeeper release sends immediately; an Innovations release waits for the office worker.
- Use **Preview file** to inspect the exact Hashref order before release. If a stock item cannot be released, correct its website publication, pricelist price, or variant OPC/SKU first.
- If Gatekeeper contract refresh fails, reconnect or refresh contracts in Admin → Settings → Integrations; the sender requires an active contract with lab number, customer number, and routing key.

Support-facing notes for the frontend runtime.

## 2026-08-11 — Stock order form

- Open the header grid and select **Stock Order Builder**, or type **stock order** into the header search bar.
- The account picker intentionally lists only lab accounts with stock-lens pricing. If an expected account is missing, confirm its CRM **Is Lab** tag and assigned stock pricing.
- Select **Add to drafts** to save a staged order. Open **Website → Quotations** to see Stock order drafts, then choose **Open draft** to continue it.

## 2026-08-06 — Header launcher shortcuts

- Open the grid icon in the admin header, then select **Activities** to go directly to CRM follow-ups and scheduled work.
- Select **Rx Order Form** to start an admin Rx quotation without first opening Website → Quotations.
- A shortcut is hidden when the signed-in staff member does not have access to its owning CRM or Website app.

## 2026-08-06 — Quote requests and replies

- A customer sends the original product and quantity details once from **Quote Requests**. The sent request cannot be edited afterward.
- Open **View conversation** beside the request to send corrections or additional details. Staff replies and customer replies remain in the linked Helpdesk ticket.
- A **Legacy request · No Helpdesk conversation** label means the request predates ticket linking; it remains visible but has no fabricated conversation.

## 2026-08-04 — Multiple accounts on one login

- Customers with more than one active company account use the account selector beside **My Account**. Customers with one account do not see the selector.
- Confirm the company name or account number shown in the selector before placing an order, opening a statement, or starting a payment.
- To grant another account, use Deploy access with the person's existing login and the additional customer. This adds access without changing the original default account.
- If an expected account is absent, verify that its membership is active. Do not create a second login or change `profiles.crm_customer_id` to force access.

## 2026-08-04 — Lab pricelist access

- In Admin → Contacts, select **Is Lab** on the portal person or their linked company and save the contact. When the customer returns to My Pricelists, Stock Lenses and the Lab Supplies section should appear.
- If access remains hidden, confirm the contact is linked to the same customer account as the portal profile and confirm the tag save did not show an error.

## 2026-07-30 — Live Helpdesk conversations

- When viewing an open ticket, new replies should appear without refreshing. If they do not, first check that the user is signed in and permitted to the ticket; the page deliberately does not subscribe to any other customer's conversation.
- Operators receive a Helpdesk notification when a customer replies. Opening the ticket shows the complete current thread; no inbox reload is needed.
- If sending fails, the operator should receive a single **Failed to send** notice. A second browser-level promise error is a regression and should be reported with the ticket URL and time.
- In a customer conversation, messages written by the signed-in customer are on the right and support replies are on the left. The office sees the inverse: staff messages right, customer messages left.
- A customer receives one automatic acknowledgement per ticket. Outside Monday–Friday, 8:30 AM–5:00 PM Barbados time, it advises that the ticket will be reviewed next business day and gives **+1 246 433-4928** for urgent help.
- In the assistant, a customer must confirm **Ask a person** before the Helpdesk conversation is created. After confirmation, use the opened ticket to continue with a human.

## 2026-07-24 — Sales app consolidation

- The Apps launcher no longer has Sales. Open CRM → Proposals for proposal work.
- Open Website → Quotations for quotes and their print previews, and Website → Orders for public-store order fulfilment.
- Old `/admin/sales/**` and `/admin/orders` addresses are intentionally unavailable; use the destination app links above.

## 2026-07-24 — DHL Express integration

- Open Admin → Settings → Integrations to save the DHL Express account number plus the MyDHL API username and password supplied by DHL. The password cannot be viewed after saving; enter both credential fields to rotate them.
- Use **Test configuration** before enabling the service. The test sends only DHL's read-only reference-data request; it does not create a shipment, label, pickup, or quote. DHL's test environment allows 500 service calls per day.
- Tracking and landed-cost requests are server-side, on-demand admin operations. The customer Delivery Status panel stays on its existing customer-scoped source until DHL tracking can be safely matched to the customer's delivery record.

## 2026-07-22 — Staff networking cards

- For a trade show or networking event, staff open their profile home screen and select **Share my card**. The QR code opens their public card without requiring the recipient to sign in.
- Recipients can use **Save contact** on the public card to download a `.vcf` contact file, or tap an email/WhatsApp button to start contact directly.
- Administrators can configure or inspect a card at Admin → Settings → Users: use the ID-card icon to edit, and the QR icon to preview. A card must be published before its QR code should be shared.
- If a card must stop being public, switch off **Publish this card** and save; the public route immediately becomes unavailable.

## 2026-07-19 — Contacts access deployment

- Start in Admin → Contacts → **Deploy access**. Search by person, email, or account number, then choose the contact and the primary customer account; the assistant will not make either choice silently.
- If a login already uses the contact email, choose whether to link it or leave it unchanged. A login that has not verified email can be prepared, but it remains locked until verification.
- Use **Access training** before live deployment for the guided sandbox scenarios. For a missing email, incompatible customer link, duplicate account number, or failed deployment, copy the operations follow-up template from its Exceptions tab.
- A synced Innovations field may fill an empty CRM field but must not overwrite a populated CRM value. Correct the contact/customer record before retrying a deployment.

## 2026-07-18 — Integration status checks

- If the payment gateway badge shows Error after credentials were corrected, open Admin → Settings → Integrations and select **Recheck & clear error**. The test creates no charge; it only verifies credential resolution and request-hash generation.
- For an Innovations duplicate account-number warning, correct the customer linkage in the source/admin workflow and then select **Recheck status**. Do not clear the warning without resolving the duplicate records.

## 2026-07-16 — Statements and live status access

- An approved customer should see Statements as an active account-navigation link. If it remains locked, review that customer's Statements feature override in the portal administration screen.
- If My Orders shows “Failed to send a request to the Edge Function” during local testing at `http://localhost:8081`, confirm the deployed Edge Functions include the latest CORS release. This is a browser request-origin issue, not an order-data result.

## 2026-07-14 — Website Portals

- Admin → Website now opens Website Portals. Website page content management remains at Admin → Website → Content.
- Select a customer account to open its Contacts edit modal without leaving Website Portals. Use Details for the signup email and contact details, and Account Settings for the Innovations account number.
- A missing website email after this release indicates an incomplete signup/profile synchronization issue, not a portal display-only field. Confirm the profile email in the customer contact flow.
- A normal click opens Portal Settings in the shared dialog. Right-click a customer row for Edit contact, Edit portal, Emulate, or Create login; unavailable actions are disabled until the customer is linked or has a website login.

## 2026-07-13 — Specialty Lenses

- Find Endless Pilot Progressive and OmniLux NAL under Lenses → Lifestyle Lenses → Specialty Lenses.
- Use Read more to open the full information in place. Opening another lens closes the first card; this is expected and helps keep long product information manageable on mobile.
- View My Price and Order This Lens retain the requested lens name in the destination URL. The price-request form and LabLink must be updated separately before they can automatically preselect that lens.

## 2026-07-13 — Bank Payment Portals

- Bank names labeled **Synced from Innovations** are managed by `dbo.EFTInstitutions`; do not rename them in the admin screen. The name must remain an exact match for the EFT customer routing field.
- Add a URL only after confirming it is the bank's customer sign-in page. A row without a verified URL does not redirect the customer and instead shows the account-support payment message.

## 2026-07-13 — Email Previews

- Find the review workspace at Admin → Settings → Email Previews.
- Select a template in the left-hand list to inspect its sample recipient, subject, trigger, and full email layout. The sample name, recipient, and subject controls update only the review preview and never send an email.
- The source path shown for a template identifies the live source-managed email. If production wording needs changing, update that template through the normal release process so every existing sender keeps the same secure rendering path.

## 2026-07-13 — Storefront product pricing

- The public storefront fetches products only through the `get_*_safe` Supabase RPCs. Do not replace those calls with direct reads from `lenses`, `supplies`, or `addons`.
- Anonymous visitors should see published sell prices, but the UI must never render base cost or add-on cost values. Run `npm run test -- --runInBand` after changing the product card or store data hook.

## 2026-07-11 — Statements and Innovations Order Status

- Statements are posted financial records. The live current balance is displayed separately and is not a printable or selectable provisional statement.
- If statement rows lack order/payment detail, verify the Innovations statement-line sync and the customer's LMS account mapping.
- My Orders shows live Innovations WIP plus valid shipments created today from the local MSSQL gateway. It shows only Rx number, patient, received date, and status; delivery tracking remains in the Live Delivery Status panel. A missing order response usually means the local live gateway/source MSSQL connection is offline, the customer has no linked account number, or duplicate account-number cleanup is still pending.
- The patient/Rx search narrows the returned WIP and same-day shipment result set.
- The sign-in form supports ordinary keyboard entry, password visibility, and reset-password access. Reset requests require the email field first; clipboard access is not required.
- My Account displays the linked ERP account number below Organization / Company. `ACC#` means the customer has not been linked to an ERP account yet; account-number changes are made by staff in the portal/ERP administration tools.
- Live Delivery Status keeps all open shipments, even older records such as shipment 10419, plus deliveries closed within 30 days. If a shipment lacks its contents or a tracking link, verify the OptiLens Local gateway response includes `orders` and a safe `tracking_url`.

## 2026-06-24 — Product-cost and analytics hardening

- If viewer or customer users cannot query `addons`, `lenses`, or `supplies` directly, that is expected; customer-safe storefront reads use the `get_*_safe` RPCs that redact cost values.
- If public analytics rows fail to insert, check that `visitor_id` is UUID-shaped, `pathname` starts with `/`, web-vital metric names are one of `CLS`, `FCP`, `INP`, `LCP`, or `TTFB`, and ratings are recognized values.
- If Auth onboarding tests fail around country selection, keep the form requirement intact and adjust the test fixture or Select mock rather than weakening validation.

## 2026-04-13 — LED PRO page and admin support notes

- New customer-facing page: `LED PRO` at `/lenses/led-pro`.
- If a user asks where to find LED PRO content, direct them through the Lifestyle Lenses menu, the lens design guide, or search for `LED PRO` on the public site.
- If LED PRO route checks fail in CI, verify both the registry entry `public.lenses.led-pro` and the runtime route declaration in `src/routes/public/PublicRoutes.tsx`.
- If the LED PRO watch section appears blank, check the embedded demo URL in `src/pages/lenses/LedProPage.tsx` before investigating local media assets.
- SLA policy descriptions in admin now pass through the shared rich-text sanitizer before display; if formatting disappears, inspect the stored HTML rather than bypassing sanitization.
- PDF preview should now open from a defined 100% manual zoom baseline; if operators report unexpected scale on first load, start investigation in `src/components/admin/PdfPreviewShell.tsx`.

## 2026-09-17 — Customer-device walk-in payments

- Staff take a walk-in payment at **Settings → Walk-in Payments** and now choose between **Take card now** (this device), **Publish link** (customer scans the counter QR and types a six-character code) and **Request by email** (customer pays from a link, valid 72 hours).
- The counter QR code should point at `https://classicvisions.net/pay`. It is the same sticker for every payment and carries no payment data, so it never needs reprinting.
- Claim codes expire after 30 minutes and work once. If a customer's card is declined, publish a new link rather than re-reading the old code — the customer-facing page tells them to ask staff.
- If a customer says the code or link does not work, that single message covers wrong, expired and already-used links on purpose; it does not tell an attacker which codes exist. Publish a fresh link instead of investigating the customer's wording.
- If **Pay without a code** is missing from the public page, Cloudflare Turnstile is not configured (`VITE_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`) or the kill switch is off. This is deliberate: self-service refuses to run unprotected.
- Self-service payments appear under **needs matching** on the same admin page. Attach each one to an order reference or a contact so it can be reconciled; nothing is posted against a customer automatically.
- Amounts now display and store as Barbados dollars. If an older receipt shows `840`, that is a pre-correction record, not a USD charge — the bank has always charged BBD.

Atlas release verification (2026-10-08): the scoped frontend and named sharing migration are deployed. The live Share dialog stays disabled until explicit enablement; administrator history loads empty, an unassigned token denies content, and sidebar width survives reload. No production page mutation, successful sharing/audit or signup test was performed. See docs/agent/HANDOFF.md for complete evidence and limits.

## 2026-10-09 — Public support attachments (local source)

In Contact us or Get support, choose Attach files, paste a file into the details field, or drag it into Iris. Images, PDF/Word/Excel/text documents and supported audio formats are accepted (5 files, 10 MB each). Review file names before Confirm & send. Files from the current Iris chat accompany the request. These changes await release.

Public support form follow-up (2026-10-09): request sections retain their natural height and the form scrolls when attachments exceed the available Iris window height. This prevents file rows from overlapping name, title and details fields.

## 2026-10-09 — Iris visitor guidance (local)

Fixed frame/policy prompts being treated as account lookups, automatic dispenser assumptions on public pages, and generated answers missing from follow-up history. Frame, coating and policy starters now answer directly with a relevant clarifying question and links. The guided lens flow retains the selected audience and gives use-specific guidance instead of promising an automatic Rx match. Search the site uses grounded site answers rather than the clipped, retrieval-free web endpoint. No backend deployment or data change. Local browser confirms the three starter replies and screen-use guide; live generated follow-ups from localhost returned a controlled fallback and remain unverified. Focused tests pass; full suite has unrelated admin credential-contract and Rx integration failures.

## 2026-10-09 — Portal ticket sends (local source)

Admin contact order questions now default to notifying the selected contact, retain the signed-in staff owner and existing account audience rules, and block missing recipients. Iris shows creation errors and retains the draft for retry. Timeline and email failures after ticket creation warn without failing the existing ticket; skipped email recipients are reported. Concurrent confirmations are guarded. Mobile forms use 16px input text, 44px buttons and a bounded scrolling admin dialog; life-buoy targets are 44px below the desktop breakpoint. No Edge Function, migration, authorization or environment changes. Frontend publication and named live email verification remain pending approval.

Ticket title follow-up (2026-10-09, local): portal Helpdesk list rows and their text flex child now allow shrinking. The title uses one-line ellipsis with a full-title hover attribute; stored text and ticket navigation stay unchanged. Status/date can wrap on narrow screens. This ships with the pending portal send repair.

## 2026-10-26 — Private clearance catalogue (local, unpublished)

Prepared the unlisted /clearance route; the random capability token stays in the URL fragment.
No menu, sitemap or public search entry is added. Tokens are checked by the receiver and
stored hashed. Anyone holding a valid link can view its sale snapshot; expiry/revocation
hides availability. Stock, internal costs and write-off notes are never exposed.

Families group exact material/manufacturer/design/colour, with separate diameter matrices.
Sphere/cylinder grids sell single-vision eaches; base/add grids sell complete multifocal pairs.
The office calculates pair stock plus matching right/left and omits unmatched multifocal lenses.
All grid columns are fixed at 80px and all colours use host semantic theme tokens. Cells use plain quantity/price text without badges, inner borders, padding or margins.

Signed-in administrators get a discreet Manage catalogue footer link to /admin/clearance.
Hide/Show family is an app-owned visibility overlay applied server-side and preserved across
snapshot refreshes. It does not disable source catalogue lenses or change stock. Non-admin
link holders cannot change visibility.

A dedicated Edge Function and RLS-protected snapshot/visibility tables are prepared. The
publisher requires a scoped server-only catalog:write API key; ordinary link reads cannot
publish. Local migration, function and routes are not deployed/applied. Daily office publishing,
private-link provisioning and production publication remain subject to explicit approval.

Calls tab (2026-10-24, local source): open a contact and choose Calls to ring your own phone and then the customer. Your admin must give you an extension first. Recorded calls show a summary, transcript and Play button. Not live until the PBX setup is done.

## 2026-10-26 — Private clearance activation
The owner-approved unlisted catalogue and daily office feed are live. Grids use fixed
80px columns, plain quantity/price cells, larger table fonts, host theme tokens and a
compact sans-serif introduction. Admin-only family visibility survives refreshes.
Token-checked database RPCs keep private stock/cost tables inaccessible. Both scoped
migrations are applied. Daily 06:00 Barbados publication was exercised unattended and
positively accepted. Desktop and 360/390px checks passed without page overflow or
script errors. No source stock/order write, reservation, payment or email occurred.

## Admin mobile navigation and capture - 2026-10-28

Local source: admin dashboard links in the account drawer and profile; compact shared mobile admin header with profile overflow; closed-by-default overlay sidebar; repeated camera photos and multi-file Rx capture with larger touch targets and cross-device list refresh. Existing admin-area authorization and capture services are retained. See docs/agent/PROJECT_KNOWLEDGE.md and HANDOFF.md for validation and release limits.

Mobile admin search follow-up (2026-10-28, local source): GlobalSearch collapses to a search button below 768px. Opening focuses a 16px input and shows viewport-wide results beneath the topbar; labels wrap and results scroll within 60dvh. Outside tap, close button, Escape and navigation dismiss it; Escape/close restore button focus. Desktop retains its inline input and Ctrl+K. Search permissions and data sources are unchanged.

Order transmission and supplementary invoices (2026-10-28): unpriced published stock items carry price_pending and lab hold notes; account-only prices, Gatekeeper default and server-driven auto-transmit for new submissions, admin switch with manual mode, and staff-issued itemised BBD invoices payable separately from the customer cart. Website shipping transitions are blocked for unpaid extras/unquoted submissions. Test fixtures and historical drafts are not auto-sent. Existing payment settlement and access controls remain authoritative. See docs/order-transmission-and-extra-invoices.md for operational limits and verification.

Store checkout verification (2026-10-28): confirmed card and on-account stock orders follow the Gatekeeper automation setting; manual mode stages submissions. The obsolete assigned-pricelist rejection is removed. Rollback-only SQL fixtures verify automatic/manual queue eligibility without sending orders.
The edit page loads the saved order before the stock entry panel opens.

On the homepage, pull the rounded handle down or tap it to open shortcuts. Pull it up, tap outside, or press Escape to close. Scroll the list normally; swiping up again at the end closes it. Approved customers get Start an Rx order, Check my orders and Buy supplies.

Call panel (2026-10-30, local source): after you press Call, the Calls tab shows whether your phone is ringing, the customer is being dialled or you are connected, with Hang up, Record and Stop recording buttons. Tell the customer before recording and stop while they give card details.

Calling from the website (2026-10-30, local source): Barbados and North American numbers can be called. Calls to North American numbers outside Barbados ask for the office's overseas-calls password on your phone after you pick up. Other international numbers can't be dialled from the website yet.
## 2026-11-20 — Classic Visions MCP and Live

After the Classic Visions plugin is connected, ask Live to review contact organization. It can show company/person, pipeline/stage, archive and account-link breakdowns. Partial coverage is reported; approvals requiring host review must be completed on screen. This source release is not yet deployed.

## 2026-12-22 — Include edging on the assigned pricelist (pending release)

My Account → Pricing: turn on Always include edging to compare lens prices including standard edging, or off to see lens-only prices. This choice is saved for the selected customer account and shared by its authorized clinic logins. If the assigned ordinary fee is unavailable, the page explains that the displayed prices exclude edging. The selected service determines actual charges on orders; retail overrides, supplies and add-ons are unaffected. The CSV indicates what is included.
