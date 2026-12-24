export default function Enquiry({sendTo}:{sendTo:string}){
  return <section className="enquiry wrap split">
    <div>
      <h2>Whole-cake enquiry</h2>
      <p>This is an enquiry. The café confirms by reply.</p>
    </div>
    <form action={'mailto:'+sendTo} method="post" encType="text/plain">
      <label>Name<input required name="Name" autoComplete="name" /></label>
      <label>Phone<input required type="tel" name="Phone" autoComplete="tel"/></label>
      <label>Date needed<input required type="date" name="Date needed"/></label>
      <label>Which cake<input required name="Which cake"/></label>
      <label>Number of people<input required type="number" min="1" name="Number of people" inputMode="numeric"/></label>
      <label>Note<textarea name="Note" rows={3}/></label>
      <button className="primary">Write the email</button>
    </form>
  </section>
}
