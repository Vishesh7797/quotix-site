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
      <p className="ask">Which skin clinic in Indore is good for acne scars?</p>
      <div className="ans"><p>These clinics list acne scar treatment and the doctor who does it:</p>
        <ol><li className="you"><b>Your clinic</b>Doctor’s qualifications, treatment options, price range and timings are all on its site.</li>
          <li><b>Clinic B</b>Offers laser treatment. No prices listed.</li><li><b>Clinic C</b>Good reviews. Treatments not described.</li></ol>
        <p className="src-list">Sources: yourclinic.in, Google reviews, clinic-b.in</p></div>
    </div><figcaption>Illustration of an AI search answer. We can’t control or guarantee what assistants say</figcaption></figure>
  );
}
export function WorkDemo() {
  return (
    <figure className="demo"><div className="panel"><table className="week"><caption>One week at a small business</caption><tbody>
      <tr><th scope="row">Meeting customers</th><td>Keep it human</td></tr>
      <tr className="pick"><th scope="row">Typing supplier bills into a sheet</th><td>Start here</td></tr>
      <tr><th scope="row">Calling back missed enquiries</th><td>Next</td></tr>
      <tr><th scope="row">Monday sales report</th><td>Next</td></tr>
      <tr><th scope="row">Setting prices</th><td>Keep it human</td></tr>
    </tbody></table></div><figcaption>How we’d sort an example week on the first call</figcaption></figure>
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
