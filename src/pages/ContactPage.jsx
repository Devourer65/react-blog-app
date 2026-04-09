export default function ContactPage() {
  return (
    <div className="container">
      <h2>Contact Us</h2>

      <form>
        <input placeholder="Name" />
        <input placeholder="Email" type="email" />
        <textarea placeholder="Message" />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}