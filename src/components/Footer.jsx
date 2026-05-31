import { contactData } from "../data/contactData";

export default function Footer() {
  return (
    <footer aria-label="Site footer">
      <div className="container">
        <div className="footer-inner">
          <div>{contactData.footerLeft}</div>
          <div>{contactData.footerRight}</div>
        </div>
      </div>
    </footer>
  );
}
