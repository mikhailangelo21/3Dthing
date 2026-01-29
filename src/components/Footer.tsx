import { CONTACT } from "../config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-title">Contact</div>
          <div>{CONTACT.email}</div>
          <div>{CONTACT.phoneDisplay}</div>
          <div className="muted">{CONTACT.location}</div>
        </div>
        <div className="footer-right muted">
          © {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
}
