export default function Footer() {
  return (
    <footer className="container site-footer">
      <p>© {new Date().getFullYear()} Saptapda Hazarika</p>
      <p>Full stack. Mobile. Real-world systems.</p>
      <a className="text-link" href="#top">
        Back to top ↗
      </a>
    </footer>
  );
}
