import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-8"><h2 className="text-xl font-semibold text-slate-900">{title}</h2><div className="mt-3 space-y-3 text-sm leading-7 text-slate-700">{children}</div></section>;
}

function Numbered({ items }: { items: string[] }) {
  return <ol className="list-decimal space-y-2 pl-6">{items.map((item) => <li key={item}>{item}</li>)}</ol>;
}

/** Browser-readable text version of the supplied Owambe Market Terms and Conditions. */
export function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <article className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-semibold text-emerald-800">Draft of Dec 9, 2026</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Owambe Market Terms and Conditions</h1>

        <Section title="1. About these terms">
          <p>These terms are a binding agreement between every user of Owambe Market and the operator of Owambe Market. By registering, listing, ordering or paying, you accept them. If you do not accept them, do not use the platform.</p>
          <p>Owambe Market is operated by Easy Peasy Markets, Business Name Registration No. 9751963, of 61A Aransan Omi Adio, Ido, Oyo State, Nigeria. Contact: easypeasyhighstreet@gmail.com, 08071074683.</p>
          <ul className="list-disc space-y-1 pl-6"><li><strong>Platform:</strong> the Owambe Market website, apps and official in-platform messaging.</li><li><strong>Operator, we, us:</strong> the business that owns and runs the Platform.</li><li><strong>Buyer:</strong> a person who browses or orders goods on the Platform.</li><li><strong>Seller:</strong> a person or business approved to list and sell goods on the Platform.</li><li><strong>User:</strong> any Buyer, Seller or visitor.</li><li><strong>Order:</strong> a Buyer's request to purchase goods listed on the Platform.</li><li><strong>Designated Account:</strong> the only bank account authorised to receive payment, set out in clause 3.</li></ul>
          <p>Owambe Market is a marketplace. Unless a listing says the Operator is the seller, the contract of sale is between the Buyer and the Seller. This does not remove any duty the law places on the Operator.</p>
        </Section>

        <Section title="2. Accounts and rules for all users"><Numbered items={[
          'You must be at least 18 years old and able to enter a binding contract.',
          'You must give true, current information. We may ask for identification and business documents before or after approval.',
          'You are responsible for your password and for activity on your account. Tell us at once if you suspect misuse.',
          'You must not use the Platform for fraud, money laundering, impersonation, harassment, hacking or any unlawful purpose.',
          'You must not post false, defamatory, obscene or misleading content, including fake reviews.',
          'You must not use the Platform to arrange payment or sales outside it.'
        ]} /><p>We may warn, restrict, suspend or close an account for breach of these terms, suspected fraud or a lawful order. We will give reasons and a chance to respond, unless the law or the risk of harm prevents it. Closing an account does not cancel existing Orders, debts or refund rights.</p></Section>

        <Section title="3. Payments">
          <p>All payments for Orders must be made only to this Designated Account:</p>
          <dl className="grid grid-cols-1 gap-2 rounded-xl bg-emerald-50 p-4 sm:grid-cols-2"><div><dt className="font-semibold">Account name</dt><dd>Easy Peasy Markets</dd></div><div><dt className="font-semibold">Account number</dt><dd>3010658558</dd></div><div><dt className="font-semibold">Bank</dt><dd>Moniepoint MFB</dd></div></dl>
          <Numbered items={[
            'Quote your Order number as the payment reference. An Order is confirmed only when the money is received in the Designated Account. A screenshot or transfer alert alone is not confirmation.',
            'Do not pay a Seller, rider, agent, staff member or any other person or account.',
            'Payments to third-party accounts, and arrangements made in chats outside the Platform, may not be recognised or relied on in settling any dispute. The Operator is not responsible for money paid that way, except where the law provides otherwise or the Operator, its staff or agents directed the payment. This clause does not stop any User from presenting evidence to the police, the FCCPC, a tribunal or a court.',
            'We will never change the Designated Account by phone call, text, social media or private chat. Any change will be published on the Platform and in these terms. Report any other request for payment to us.',
            'We hold the Seller’s proceeds until delivery is confirmed and the return window in clause 8 has closed without an open claim. We then pay the Seller, less commission and agreed charges, within [3] business days.',
            'Prices are in naira. The total, including delivery, taxes and any other charge, must be shown before the Buyer pays.'
          ]} />
        </Section>

        <Section title="4. Buyer terms"><Numbered items={[
          'Read the description, price, delivery charge, seller details and return conditions before ordering.',
          'Pay only as set out in clause 3.',
          'Give a correct delivery address and phone number and be available to receive the goods or name someone who will.',
          'Inspect goods on delivery where possible and report problems through the Platform. Accepting delivery does not remove your return rights.',
          'You may cancel an Order before delivery. Any cancellation charge will not exceed the direct loss actually caused, and will be disclosed before you order.',
          'Do not make false claims, swap or damage returned goods, or abuse the refund process.',
          'Reviews must be honest and based on a real purchase.'
        ]} /></Section>

        <Section title="5. Seller terms">
          <h3 className="font-semibold text-slate-900">Joining</h3><p>A Seller must provide a full name, address, phone number, email, valid identification and bank details in the Seller’s own name. Businesses must also provide Corporate Affairs Commission (CAC) registration and a tax identification number. We may verify these and refuse or suspend approval.</p>
          <h3 className="font-semibold text-slate-900">Listings and goods</h3><Numbered items={[
            'List only goods made in Nigeria that you own or have authority to sell.',
            'Describe goods truthfully, with real photographs, price, size, material, condition, defects and delivery time. Disclose any editing that changes colour or appearance.',
            'Clearly mark second-hand or refurbished goods and state any known defect.',
            'Hold every licence and approval your goods require, including from NAFDAC and the Standards Organisation of Nigeria, and label them as the law requires.',
            'Do not list counterfeit, stolen, expired, unsafe or recalled goods, weapons, ammunition, narcotics, prescription medicines, human or protected wildlife products, or anything else prohibited by law.'
          ]} />
          <h3 className="font-semibold text-slate-900">Orders and money</h3><Numbered items={[
            'Confirm or decline an Order within 12 hours and dispatch within the time shown on the listing.',
            'Do not ask a Buyer to pay you directly or to move the sale off the Platform.',
            'Commission is 3% of the item price. Other fees apply only if disclosed to you in advance.',
            'Respond to a return or complaint within 48 hours.',
            'You bear the cost of refunds, replacements and return delivery where goods are defective, unsafe, wrong or not as described. We may deduct these from money due to you, after notifying you with reasons.',
            'You are responsible for your own taxes and records.'
          ]} />
          <h3 className="font-semibold text-slate-900">Responsibility</h3><p>The Seller will compensate the Operator for losses, claims and penalties caused by the Seller’s goods, listings, breach of these terms or breach of law. This does not cover loss caused by the Operator. A Seller may close their account on [14] days’ notice after completing open Orders and claims.</p>
        </Section>

        <Section title="6. Operator’s obligations and liability">
          <h3 className="font-semibold text-slate-900">What the Operator will do</h3><Numbered items={[
            'Verify each Seller’s identity and contact details and show the Seller’s details to Buyers before purchase.',
            'Run the Platform with reasonable care and skill and protect payments and personal data.',
            'Account to Sellers for money held and pay it as set out in clause 3.',
            'Provide a way to report unsafe, unlawful or misleading listings, and review reports promptly.',
            'Help Buyers where goods are not delivered, fraud occurs or a Seller disappears, including refunding money we still hold.',
            'Not post, suppress or manipulate reviews to mislead.',
            'Keep transaction and complaint records for at least five years and cooperate with regulators.'
          ]} />
          <h3 className="font-semibold text-slate-900">What the Operator may do</h3><p>We may remove listings, hold disputed funds while a claim is investigated, cancel suspicious Orders with a full refund, and improve or suspend parts of the Platform.</p>
          <h3 className="font-semibold text-slate-900">Limits of liability</h3><p>We do not promise that the Platform will always be available or error-free. We are not liable for loss caused by events beyond our reasonable control, or by a User’s own breach or negligence. To the extent the law allows, our total liability to a Seller is limited to the commission we received from that Seller in the previous six months. Nothing in these terms excludes or limits liability for death or personal injury, fraud, defective goods, or any consumer right that cannot lawfully be excluded.</p>
        </Section>

        <Section title="7. Delivery"><Numbered items={[
          'The delivery fee and estimated date are shown before payment.',
          'Goods must be delivered within the agreed time, or within 7 days of the Order if no time was agreed.',
          'If delivery is late, the Buyer may agree a new date or cancel and receive a full refund, including delivery fees.',
          'The risk of loss or damage stays with the Seller until the goods are actually received by the Buyer or the Buyer’s nominee.',
          'The rider or agent may require a delivery code, signature or identification. Never give a delivery code before receiving the goods.',
          'Where a Buyer fails to receive goods without good reason, we may deduct the actual cost of the failed delivery from the refund.'
        ]} /></Section>

        <Section title="8. Returns and refunds policy">
          <p>Faulty, unsafe, wrong or misdescribed goods can always be returned as the law provides. “No return, no refund” does not apply on Owambe Market.</p>
          <div className="overflow-x-auto"><table className="min-w-full border-collapse text-left text-sm"><thead><tr className="bg-slate-100"><th className="border p-3">Reason for return</th><th className="border p-3">Time to report, from delivery</th><th className="border p-3">Return delivery paid by</th><th className="border p-3">Remedy</th></tr></thead><tbody><tr><td className="border p-3">Faulty, damaged, unsafe, counterfeit, wrong, incomplete or not as described</td><td className="border p-3">Please report within 7 days. Legal rights continue for at least 3 months.</td><td className="border p-3">Seller</td><td className="border p-3">Full refund including delivery fee, or repair or replacement if the Buyer chooses</td></tr><tr><td className="border p-3">Change of mind or wrong size chosen by Buyer</td><td className="border p-3">7 days</td><td className="border p-3">Buyer</td><td className="border p-3">Refund of item price</td></tr></tbody></table></div>
          <h3 className="font-semibold text-slate-900">Change-of-mind returns</h3><p>The item must be unused, unwashed and complete, with tags and packaging. The following cannot be returned for change of mind, though they can be returned if faulty or not as described:</p><ul className="list-disc pl-6"><li>food, drinks and other perishables</li><li>underwear, swimwear, earrings, and opened cosmetics or personal care items</li><li>made-to-order, tailored or personalised goods, including custom aso ebi and printed souvenirs</li><li>fabric already cut to the Buyer’s order</li><li>digital products already downloaded or accessed</li></ul>
          <h3 className="font-semibold text-slate-900">How to return</h3><Numbered items={[
            'Open a return request on the Platform with the Order number, reason and photographs or video.',
            'We acknowledge it within 48 hours and give return instructions.',
            'Send or hand over the goods within [5] business days of those instructions. Do not send money or goods to anyone not named in them.',
            'The goods are inspected. For faulty goods, original packaging is not required.',
            'If we reject the request, we give written reasons and the Buyer may appeal under clause 9.'
          ]} />
          <h3 className="font-semibold text-slate-900">Faults</h3><p>For a fault reported within 30 days of delivery, we presume it existed on delivery unless the Seller shows otherwise. Repair or replacement must be completed within 14 days. If it fails, or a new fault appears within 30 days, the Buyer may take a full refund. A claim may be refused where the damage was caused by the Buyer’s misuse, or the Buyer was told of the specific defect and accepted it before buying.</p>
          <h3 className="font-semibold text-slate-900">Refunds</h3><p>Refunds are paid within 7 business days after approval, to the account the Buyer paid from unless the Buyer agrees otherwise. Buyers will not be forced to accept vouchers or store credit. We send written confirmation of the amount.</p>
        </Section>

        <Section title="9. Complaints and disputes"><Numbered items={[
          'Raise the complaint on the Platform or through the contacts in clause 1.',
          'We acknowledge it within 48 hours and respond substantively within 15 business days. If we need longer, we explain why and give a new date within a further 15 business days.',
          'We consider Order records, payments into the Designated Account, in-platform messages, delivery records, photographs and both sides’ accounts.',
          'Payments to third-party accounts and chats outside the Platform may not be used by us as proof of payment or of agreed terms. Clause 3.3 applies.',
          'Either party may ask for a review by a person not involved in the first decision.'
        ]} /><p>A consumer may at any time complain to the Federal Competition and Consumer Protection Commission (FCCPC) or go to court. Our process does not remove that right.</p><p>A dispute between the Operator and a Seller that is not settled within 30 days may be referred to mediation, then arbitration in [Lagos] under the Arbitration and Mediation Act 2023. Either side may seek urgent relief from a court.</p></Section>

        <Section title="10. Data protection, intellectual property and general terms">
          <h3 className="font-semibold text-slate-900">Personal data</h3><p>We process personal data under the Nigeria Data Protection Act 2023 and its implementing directive, as explained in our Privacy Notice. Users may ask to access, correct or delete their data and may complain to the Nigeria Data Protection Commission. Sellers and delivery agents may use Buyer data only to fulfil Orders and handle claims.</p>
          <h3 className="font-semibold text-slate-900">Intellectual property</h3><p>The Owambe Market name, logo, design and software belong to the Operator or its licensors. Sellers keep ownership of their content and allow us to display and promote it for the Platform. Report suspected infringement to our support contact.</p>
          <h3 className="font-semibold text-slate-900">Changes</h3><p>We will give at least [14] days’ notice of material changes, except urgent legal or security changes. Changes do not affect Orders already placed. Users will be asked to accept material changes.</p>
          <h3 className="font-semibold text-slate-900">General</h3><p>These terms are governed by the laws of the Federal Republic of Nigeria, including the Federal Competition and Consumer Protection Act 2018 and the Cybercrimes (Prohibition, Prevention, etc.) Act 2015 as amended.</p><p>Electronic acceptance, records and notices are valid to the extent Nigerian law allows. If any term is invalid, the rest continues to apply. Where these terms conflict with a legal right, the legal right prevails. A delay in enforcing a term is not a waiver of it.</p>
        </Section>
        <Link to="/" className="mt-8 inline-block font-semibold text-emerald-800 underline">Back to the marketplace</Link>
      </article>
    </main>
  );
}
