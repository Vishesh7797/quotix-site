export function WhatsAppDemo() {
  return (
    <figure className="demo">
      <div className="phone">
        <header><b>Your clinic</b><span>Assistant</span></header>
        <div className="chat">
          <p className="me">Hi, do you do root canals? How much?<time>11:08 pm</time></p>
          <p>Hello! Yes, we do. The dentist confirms the price after an X-ray. Is the tooth hurting now?<time>11:08 pm</time></p>
          <p className="me">Yes since yesterday<time>11:09 pm</time></p>
          <p>Sorry to hear that. The first slots tomorrow are 10:30 am and 12:00 pm. Which one suits you?<time>11:09 pm</time></p>
          <p className="me">10:30<time>11:10 pm</time></p>
          <p>Booked for 10:30 am tomorrow. If you have swelling or fever tonight, please call the clinic now.<time>11:10 pm</time></p>
        </div>
      </div>
      <figcaption>Example conversation with a dental clinic’s bot</figcaption>
    </figure>
  );
}
export function SearchDemo() {
  return (
    <figure className="demo"><div className="panel">
      <p className="ask">Which skin clinic near me is good for acne scars?</p>
      <div className="ans"><p>These clinics list acne scar treatment and the doctor who does it:</p>
        <ol><li className="you"><b>Your clinic</b>Doctor’s qualifications, treatment options, price range and timings are all on its site.</li>
          <li><b>Clinic B</b>Offers laser treatment. No prices listed.</li><li><b>Clinic C</b>Good reviews. Treatments not described.</li></ol>
        <p className="src-list">Sources: yourclinic.com, Google reviews, clinic-b.com</p></div>
    </div><figcaption>Example answer from an AI assistant</figcaption></figure>
  );
}
export function NightDemo() {
  return (
    <figure className="demo"><div className="panel"><h2 className="ptitle">While you were asleep</h2><ol className="tl">
      <li><time>11:08 pm</time><div><b>Support agent</b><span>Answered a customer in Spanish and moved her delivery to Friday</span></div></li>
      <li><time>12:40 am</time><div><b>Accounts agent</b><span>Entered 13 of 14 supplier invoices</span></div></li>
      <li><time>3:15 am</time><div><b>Sales agent</b><span>Followed up 6 open quotes and booked a call for 10:30</span></div></li>
      <li><time>6:00 am</time><div><b>Reports agent</b><span>Sent yesterday’s numbers to your phone</span></div></li>
    </ol><p className="need"><b>1 thing needs you</b>Invoice 2207 is $400 higher than the order. Pay it or query it?</p></div>
    <figcaption>Example night at a business running four agents</figcaption></figure>
  );
}
export function TraceDemo() {
  return (
    <figure className="demo"><div className="panel"><p className="ask">Can we get 40 more of the oak chairs by the 15th?</p>
      <h2 className="ptitle" style={{ marginTop: 22 }}>What the agent did</h2><ol className="trace">
      <li><b>Read the email</b>Repeat customer, order for 40 chairs</li>
      <li><b>Checked stock</b>26 ready, 14 due on the 9th</li>
      <li><b>Checked the account</b>All invoices paid, usual price applies</li>
      <li><b>Wrote the quote</b>40 chairs, delivery on the 12th</li>
      <li className="wait"><b>Waiting for you</b>Quotes over $5,000 need your approval</li>
    </ol></div><figcaption>Example: one customer email, handled by an agent</figcaption></figure>
  );
}
export function SupportDemo() {
  return (
    <figure className="demo"><div className="phone"><header><b>Your store</b><span>Support agent</span></header><div className="chat">
      <p className="me">Hola, mi pedido no ha llegado. Es el 4821<time>9:41 pm</time></p>
      <p>Hola Lucía. El pedido 4821 está en la ciudad y salía mañana. ¿Prefieres otro día?<time>9:41 pm</time></p>
      <p className="me">El viernes mejor<time>9:42 pm</time></p>
      <p>Listo. Llega el viernes entre las 9 y las 13 h. Te acabo de enviar la confirmación.<time>9:42 pm</time></p>
    </div></div><figcaption>Example: order found, delivery moved and confirmation sent in Spanish</figcaption></figure>
  );
}
export function SalesDemo() {
  return (
    <figure className="demo"><div className="panel"><h2 className="ptitle">One lead, start to finish</h2><ol className="tl">
      <li><time>Mon 8:02</time><div><b>Fills in your form</b><span>Asks about pricing for 25 people</span></div></li>
      <li><time>Mon 8:03</time><div><b>Agent replies</b><span>Answers the question and asks when they want to start</span></div></li>
      <li><time>Thu 10:00</time><div><b>Follows up</b><span>No reply yet, so it sends an example from their industry</span></div></li>
      <li><time>Thu 10:20</time><div><b>Call booked</b><span>Friday at 3:00, with notes ready for your salesperson</span></div></li>
    </ol></div><figcaption>Example lead handled by a sales agent</figcaption></figure>
  );
}
export function OpsDemo() {
  return (
    <figure className="demo"><div className="panel"><table className="week"><caption>This morning’s invoices</caption><tbody>
      <tr><th scope="row">Harbour Timber, $2,140</th><td>Matched and entered</td></tr>
      <tr><th scope="row">Lumen Electric, $386</th><td>Matched and entered</td></tr>
      <tr className="pick"><th scope="row">Northline Freight, $1,920</th><td>Needs you: $400 over the order</td></tr>
      <tr><th scope="row">Castle Print, $75</th><td>Matched and entered</td></tr>
      <tr><th scope="row">Orchard Foods, $610</th><td>Matched and entered</td></tr>
    </tbody></table></div><figcaption>Example of an accounts agent’s morning list</figcaption></figure>
  );
}
export function ClinicDemo() {
  return (
    <figure className="demo"><div className="panel"><ol className="tl">
      <li><time>9:12 am</time><div><b>Patient books</b><span>Picks 6:00 pm and pays on your site</span></div></li>
      <li><time>5:30 pm</time><div><b>Reminder goes out</b><span>WhatsApp message with the video link</span></div></li>
      <li><time>6:00 pm</time><div><b>Video consult</b><span>Reports and history open beside the call</span></div></li>
      <li><time>6:20 pm</time><div><b>Prescription sent</b><span>On your letterhead, saved to the patient’s record</span></div></li>
      <li><time>Day 14</time><div><b>Follow-up</b><span>Patient gets a message to book the review</span></div></li>
    </ol></div><figcaption>One example patient, from booking to follow-up</figcaption></figure>
  );
}
