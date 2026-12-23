import { profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-brand" aria-hidden="true">
          {profile.shortName}
        </p>
        <div className="footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
          </span>
          <span className="footer-mid">{profile.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
