import { company, footer, labels, site } from '../content/site'
import { Words } from './Words'

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p className="sign-off">
          <Words>{footer.line}</Words>
        </p>
        <div className="foot">
          <p>
            © {company.legalName}. Registered in {company.registeredIn}.
            {company.companyNumber && ` Company number ${company.companyNumber}.`}
            {company.registeredOffice && ` Registered office: ${company.registeredOffice}.`}
          </p>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            {site.instagram.map((account) => (
              <li key={account.handle}>
                <a href={account.href}>{account.handle}</a>
              </li>
            ))}
            <li>
              <a href="/privacy">{labels.privacy}</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
