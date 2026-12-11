# ADASSA Website
## Technical Architecture

**Document status:** Proposed target architecture

**Project:** ADASSA Website

**Repository:** Adassa-Enterprise-Solutions/adassa

**Architecture date:** 10 December 2026

**Production URL:** https://adassa.com.jm/

**Working branch:** feature/phase-1-project-foundation

---

## 1. Purpose

This document defines the technical architecture for the evolution of the ADASSA website into the corporate gateway for ADASSA Enterprise Solutions.

It establishes:

- The overall system architecture.
- Hosting and deployment responsibilities.
- The static website architecture.
- Frontend component and asset organisation.
- Authentication and optional backend services.
- Security and privacy boundaries.
- Development, testing and deployment practices.
- Integration and future extension principles.

The architecture is intended to guide implementation decisions and maintain consistency as the website evolves.

### 1.1 Architectural objectives

The architecture must:

1. Preserve the existing working website while improvements are introduced.
2. Retain Jekyll and GitHub Pages as the primary static-site platform.
3. Use Cloudflare for domain delivery and applicable edge security services.
4. Maintain a responsive, accessible and professional corporate website.
5. Keep public corporate content accessible without registration.
6. Support optional email/password and Google authentication.
7. Keep ADASSA Store, Academy and Finance operationally independent initially.
8. Introduce backend services only when justified by functional requirements.
9. Minimise unnecessary dependencies and infrastructure costs.
10. Support future engineering, enterprise software and research initiatives.

---

## 2. Architecture principles

The following principles govern technical decisions.

### 2.1 Static-first architecture

The public corporate website will primarily consist of pre-generated HTML, CSS, JavaScript and media assets.

Jekyll will generate the website during the build process. Visitors will receive static content from GitHub Pages through Cloudflare.

A server-side application is not required merely to display corporate information, articles, capability descriptions or venture information.

### 2.2 Progressive enhancement

The website must remain useful when optional JavaScript functionality is unavailable.

Core navigation, corporate information and public content should not depend on JavaScript execution.

JavaScript will provide enhancements such as interactive navigation, search interfaces and optional account functionality.

### 2.3 Modular organisation

The implementation should separate:

- Page layouts.
- Reusable presentation components.
- Structured website data.
- Stylesheets.
- JavaScript functionality.
- Backend integration code.
- Configuration and deployment files.

This organisation improves maintainability without introducing a complex frontend framework.

### 2.4 Minimum necessary infrastructure

Do not introduce databases, serverless functions, authentication services or external APIs without an identified requirement.

Where a requirement can be satisfied with static content, prefer the static implementation.

### 2.5 Security by design

Security requirements must be considered before introducing interactive features, authentication, data collection or external integrations.

No private credentials or privileged service credentials may be placed in public website assets.

### 2.6 Incremental evolution

The existing Jekyll implementation is the starting point.

Changes should be introduced in manageable increments, tested locally and reviewed before merging into the production branch.

---

## 3. High-level system architecture

### 3.1 Logical architecture

The proposed architecture consists of the following layers:

1. Visitor and browser.
2. Cloudflare edge services.
3. GitHub Pages hosting.
4. Jekyll-generated static website.
5. Optional Firebase services.
6. Independent ADASSA ventures and external service providers.

```mermaid
flowchart TD
    V[Website Visitor] --> B[Web Browser]
    B --> CF[Cloudflare Edge]
    CF --> GH[GitHub Pages]
    GH --> WEB[Jekyll Generated Website]

    WEB --> HTML[HTML and Liquid Output]
    WEB --> CSS[CSS and Media Assets]
    WEB --> JS[JavaScript Modules]

    JS -. Optional authentication .-> AUTH[Firebase Authentication]
    JS -. Optional application data .-> FS[Cloud Firestore]
    JS -. Optional backend operations .-> FN[Firebase Functions]

    WEB -. External links .-> STORE[ADASSA Store]
    WEB -. External links .-> ACADEMY[ADASSA Academy]
    WEB -. External links .-> FINANCE[ADASSA Finance]
    WEB -. External links .-> OTHER[Other ADASSA Ventures]
```

The diagram represents the target architecture. The Firebase integrations are proposed capabilities, not a statement that they are currently implemented.

### 3.2 Responsibility boundaries

| Component | Primary responsibility |
|---|---|
| Browser | Render pages and execute client-side functionality |
| Cloudflare | DNS, CDN, TLS and configured edge security |
| GitHub Pages | Host and serve generated static files |
| Jekyll | Generate pages and assemble website content |
| HTML/CSS | Structure and presentation |
| JavaScript | Optional client-side interactions |
| Firebase Authentication | User authentication, if implemented |
| Firestore | Application data, if justified |
| Cloud Functions | Trusted backend operations, if justified |
| External ventures | Their own business and application functionality |

Each component should have a clearly defined responsibility.

---

## 4. Hosting and delivery architecture

### 4.1 Hosting model

The approved hosting arrangement is:

- Source control: GitHub.
- Static website hosting: GitHub Pages.
- DNS and edge services: Cloudflare.
- Public domain: `adassa.com.jm`.
- Production URL: `https://adassa.com.jm/`.

### 4.2 Request flow

The intended public request flow is:

1. A visitor requests `https://adassa.com.jm/`.
2. DNS resolves through the configured Cloudflare arrangement.
3. Cloudflare applies the applicable edge services.
4. The request reaches the GitHub Pages hosting infrastructure.
5. GitHub Pages returns the generated website content.
6. The browser renders the page and loads its referenced assets.

The actual DNS, proxy and origin configuration must be verified in Cloudflare and GitHub before any infrastructure changes are made.

### 4.3 Cloudflare responsibilities

Cloudflare may provide:

- DNS management.
- CDN and caching.
- TLS configuration.
- HTTP security headers through supported configuration.
- Web Application Firewall features where available.
- Rate limiting where justified and supported.
- Traffic and security analytics.
- Redirect and routing rules.

Cloudflare configuration must be reviewed before introducing rules that could interfere with GitHub Pages verification, certificate issuance or deployment.

### 4.4 GitHub Pages responsibilities

GitHub Pages will:

- Serve the generated static website.
- Use the configured custom domain.
- Provide the public website hosting endpoint.

GitHub Actions will handle the build and deployment workflow.

GitHub Pages is not a general-purpose application server and must not be treated as one.

### 4.5 Deployment principle

The production site must only receive changes that have passed the agreed review and testing process.

Feature branches and pull requests will be used for development.

No experimental feature should be deployed directly to production simply because it builds successfully.

---

## 5. Jekyll architecture

### 5.1 Build-time responsibilities

Jekyll is responsible for:

- Reading website configuration.
- Processing Liquid templates.
- Reading structured data files.
- Applying page layouts.
- Including reusable components.
- Processing Markdown content.
- Generating HTML pages.
- Generating configured feeds and sitemap files.
- Producing the final static website in `_site/`.

Jekyll performs these operations during the build process, not in response to individual visitor requests.

### 5.2 Proposed repository organisation

The following structure is a target organisation. It will be introduced gradually, preserving existing working functionality.

```text
adassa/
├── _config.yml
├── _data/
│   ├── navigation.yml
│   ├── ventures.yml
│   └── capabilities.yml
├── _includes/
│   ├── components/
│   ├── navigation/
│   ├── sections/
│   ├── head.html
│   ├── header.html
│   └── footer.html
├── _layouts/
│   ├── default.html
│   ├── page.html
│   └── post.html
├── _pages/
│   ├── about/
│   ├── engineering/
│   ├── enterprise-technology/
│   ├── innovation-research/
│   └── ventures/
├── _posts/
├── assets/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── fonts/
├── docs/
├── tests/
├── firebase/
│   ├── firestore.rules
│   └── firestore.indexes.json
├── .github/
│   └── workflows/
├── Gemfile
├── README.md
└── LICENSE
```

This is not an instruction to recreate the repository immediately.

Existing paths and layouts will be reviewed before files are moved or renamed. Any restructuring must preserve URLs, content and existing functionality.

### 5.3 Layout responsibilities

Layouts define the overall structure of page types.

The target layout responsibilities are:

- `default.html`: common website structure.
- `page.html`: standard corporate content pages.
- `post.html`: news and article presentation.

Layouts should remain concerned with page structure rather than containing large amounts of page-specific business logic.

### 5.4 Reusable includes

Includes will provide reusable presentation components such as:

- Site header.
- Main navigation.
- Footer.
- Breadcrumbs.
- Hero sections.
- Capability summaries.
- Venture cards.
- Contact sections.
- SEO metadata components.

Reusable components should accept data where practical instead of duplicating nearly identical HTML.

### 5.5 Structured website data

Frequently reused content should be held in Jekyll data files.

Examples:

- `_data/navigation.yml`: navigation labels and destinations.
- `_data/ventures.yml`: venture names, descriptions and links.
- `_data/capabilities.yml`: corporate capabilities and summaries.

This keeps content separate from presentation and makes future updates easier.

### 5.6 Content organisation

Corporate pages and editorial content should be organised according to their purpose.

The public website should support:

- Corporate identity.
- About ADASSA.
- Engineering.
- Enterprise Technology.
- Innovation and Research.
- Our Ventures.
- News and Insights.
- Contact.

The existing blog functionality should be retained where practical and aligned with the new corporate content strategy.

---

## 6. Frontend architecture

### 6.1 HTML

Use semantic HTML5.

Appropriate elements should be used for:

- Navigation.
- Main content.
- Articles.
- Sections.
- Headings.
- Forms.
- Buttons.
- Links.

The document structure should support accessibility, search engines and maintainability.

### 6.2 CSS

Use CSS3 with a clear separation of responsibilities.

The preferred organisation is:

- Global design tokens and foundational styles.
- Layout and responsive behaviour.
- Reusable component styles.
- Page-specific styles only where necessary.

CSS custom properties should be used for reusable design values such as:

- Brand colours.
- Typography.
- Spacing.
- Borders.
- Shadows.
- Content widths.
- Responsive breakpoints.

Avoid unnecessary duplication and progressively reduce dependence on legacy styling where safe.

### 6.3 JavaScript

Use browser-native JavaScript ES modules.

JavaScript should be divided by functional responsibility rather than concentrated in one large file.

Potential modules include:

- Navigation interactions.
- Search interface.
- Authentication interface.
- Form validation.
- Analytics or consent integration, where approved.

Only functionality that is actually required should be implemented.

The existing `main.js` and `login.js` must be reviewed before any new implementation replaces or extends them.

### 6.4 Dependency policy

Prefer browser-native capabilities and existing project dependencies.

Before introducing a new library, evaluate:

- Functional necessity.
- Bundle size.
- Maintenance status.
- Security history.
- Licence.
- Browser compatibility.
- Long-term maintenance cost.

A large frontend framework is not justified for the current corporate website requirements.

---

## 7. Authentication architecture

### 7.1 Authentication requirement

The approved initial account options are:

- Email and password.
- Google authentication.

Public visitors must not be required to register to read corporate website content.

### 7.2 Firebase Authentication

A separate Firebase project is proposed for the corporate website.

Proposed project identity:

`adassa-website`

The existing ADASSA Store Firebase project, `adassa-store-dfdd1`, must remain separate.

The corporate website must not reuse the Store Firebase project merely to simplify implementation.

### 7.3 Account independence

Initially, ADASSA ventures will maintain independent account identities and data.

The initial architecture does not include:

- Cross-venture single sign-on.
- Automatic account linking between ventures.
- Shared user databases.
- Centralised identity federation.

Any future identity integration requires a separate architectural decision.

### 7.4 Client-side authentication

Firebase client configuration may be included in public website code where required.

Firebase client configuration is not equivalent to a private service credential.

Security must instead be enforced through:

- Firebase Authentication configuration.
- Firestore security rules.
- Appropriate authorised operations.
- App Check where justified.
- Server-side validation for privileged operations.

Private service-account credentials and privileged secrets must never be embedded in browser code.

### 7.5 Account lifecycle

If registration is implemented, the design must account for:

- Registration.
- Email verification.
- Sign-in.
- Sign-out.
- Password reset.
- Authentication errors.
- Account deletion.
- User privacy and data handling.

The actual implementation must follow the supported Firebase Authentication behaviour and security requirements.

---

## 8. Backend and data architecture

### 8.1 General principle

The public corporate website does not require a database simply to publish corporate information.

Static content should remain in the Jekyll content and data structures unless there is a demonstrated need for dynamic data.

### 8.2 Firestore

Cloud Firestore may be introduced for specific application requirements such as:

- User profile records.
- User preferences.
- Approved interactive corporate features.
- Other narrowly defined application data.

It should not become a general-purpose repository for static corporate content without justification.

### 8.3 Cloud Functions

Cloud Functions may be introduced when an operation requires a trusted backend.

Examples include:

- Privileged operations.
- Validated server-side processing.
- Protected third-party API integration.
- Operations involving private credentials.

A browser must not be given privileged access merely because it can communicate with Firebase.

### 8.4 Data ownership

Each venture remains responsible for its own operational data.

The corporate website may provide links and high-level information about ventures, but it must not assume ownership of their application databases or business transactions.

### 8.5 Data minimisation

Only information necessary for an identified purpose should be collected.

Before introducing a data collection feature, define:

- Purpose.
- Data fields.
- Access requirements.
- Retention period.
- Deletion process.
- Privacy disclosures.
- Security controls.

---

## 9. External service integrations

The current website contains references to external services, including:

- Google Analytics.
- Brevo contact form services.
- Google reCAPTCHA.
- External content delivery networks.
- Social media platforms.

These integrations must be reviewed individually.

### 9.1 Integration requirements

For each integration, document:

1. Business purpose.
2. Data transmitted.
3. Third-party dependencies.
4. Required domains and endpoints.
5. Security implications.
6. Privacy implications.
7. Availability and failure behaviour.
8. Ongoing cost, where applicable.

### 9.2 External service resilience

The failure of an optional external service should not make unrelated corporate pages unusable.

Forms should provide clear feedback when submission fails.

External resources should be loaded only when necessary.

### 9.3 Analytics

Analytics should be implemented consistently with the approved privacy policy and applicable consent requirements.

Existing analytics configuration must be reviewed before being retained, changed or removed.

---

## 10. Security architecture

### 10.1 Security boundaries

The principal security boundaries are:

- Public browser environment.
- Cloudflare edge.
- GitHub Pages hosting.
- Public GitHub repository.
- Firebase client services.
- Trusted backend services, if introduced.
- Third-party integrations.

Browser code must be considered publicly accessible and modifiable by visitors.

### 10.2 Security headers

The target security-header policy should consider:

| Header | Purpose |
|---|---|
| Content-Security-Policy | Restrict permitted resource sources and execution |
| Strict-Transport-Security | Require HTTPS after appropriate validation |
| X-Content-Type-Options | Prevent MIME type sniffing |
| Referrer-Policy | Control referrer information |
| Permissions-Policy | Restrict unnecessary browser capabilities |
| frame-ancestors | Restrict framing through CSP |

The actual delivery mechanism must be verified for the GitHub Pages and Cloudflare configuration.

Do not assume that placing a file in the Jekyll source directory automatically creates an HTTP response header.

### 10.3 Content Security Policy

CSP should be introduced carefully.

The recommended process is:

1. Inventory all current resource origins.
2. Identify required scripts, stylesheets, fonts, images and connections.
3. Establish a report-only policy.
4. Review violations.
5. Remove unnecessary external dependencies.
6. Refine the policy.
7. Enforce the policy after testing.

Avoid broad wildcard allowances and unsafe inline execution wherever practical.

### 10.4 Application security

Implementation must address:

- Cross-site scripting.
- Injection vulnerabilities.
- Open redirects.
- Unsafe URL handling.
- Form abuse.
- Authentication weaknesses.
- Unauthorised data access.
- Exposure of secrets.
- Third-party script risks.

User-controlled content must be validated and safely rendered.

### 10.5 Firebase security

If Firestore is introduced:

- Use restrictive security rules.
- Deny access by default unless explicitly authorised.
- Validate ownership and permissions.
- Test rules using the Firebase Emulator Suite.
- Avoid relying on client-side validation as a security boundary.

App Check should be considered where it provides meaningful protection for the selected services.

### 10.6 Secrets management

Never commit:

- Firebase service-account private keys.
- API secrets.
- SMTP credentials.
- OAuth client secrets.
- Payment-provider secret keys.
- Private access tokens.

Use an appropriate secrets-management mechanism for the service performing the operation.

GitHub Actions secrets or an appropriate cloud secrets service may be used when required.

---

## 11. Privacy and compliance

The website must provide clear information about:

- Corporate identity.
- Contact information.
- Personal information collection.
- Cookies and analytics, where applicable.
- External service providers.
- Account management.
- Data retention.
- User rights and deletion procedures.

Privacy and terms documents must be reviewed as features and integrations evolve.

The implementation must not imply that a privacy or legal review has been completed merely because a policy page exists.

---

## 12. Build and deployment architecture

### 12.1 Local development

The local development environment should support:

- Ruby.
- Bundler.
- Jekyll.
- Required Jekyll plugins.
- A local HTTP server.
- Browser verification.

The repository's dependency requirements should be reproducible.

### 12.2 GitHub Actions

The deployment workflow should:

1. Check out the repository.
2. Set up a compatible Ruby environment.
3. Install the required dependencies.
4. Build the Jekyll website.
5. Fail if the build is unsuccessful.
6. Upload the generated Pages artifact.
7. Deploy the approved artifact to GitHub Pages.

The existing workflow must be assessed before modifications are made.

### 12.3 Branch strategy

Use the following development pattern:

- `main`: production-ready code.
- `feature/*`: feature development.
- Pull requests: review and integration.

Changes should be small enough to inspect and test.

### 12.4 Testing

Testing should include:

- Jekyll production build.
- HTML validation.
- Internal link checks.
- Responsive browser checks.
- Accessibility checks.
- JavaScript syntax checks.
- Functional testing of interactive components.
- Security configuration checks.
- Firebase Emulator tests where applicable.

### 12.5 Production verification

After an approved deployment, verify:

- Homepage availability.
- Primary navigation.
- Key corporate pages.
- Contact functionality.
- Mobile rendering.
- HTTPS.
- Canonical URLs.
- Sitemap and robots behaviour.
- Browser console errors.

A successful build alone does not prove that the production website is functioning correctly.

---

## 13. Environment separation

The architecture should distinguish the following environments.

### 13.1 Local development

Purpose:

- Develop features.
- Run Jekyll locally.
- Test content and presentation.
- Use Firebase emulators where appropriate.

Local testing must not modify production data.

### 13.2 Preview and review

Purpose:

- Review feature branches.
- Test proposed changes.
- Obtain approval before production deployment.

A suitable preview approach should be selected based on GitHub Pages and Cloudflare capabilities.

### 13.3 Production

Purpose:

- Serve the approved public corporate website.
- Use the production domain.
- Connect only to approved production services.

Production configuration and credentials must not be mixed with local development configuration.

---

## 14. Performance and accessibility

### 14.1 Performance

Priorities include:

- Optimised images.
- Appropriate image dimensions.
- Efficient CSS.
- Minimal JavaScript.
- Sensible caching.
- Reduced third-party requests.
- Avoidance of unnecessary dependencies.

Performance should be measured rather than assumed.

### 14.2 Responsive design

The website must support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Navigation, typography, images, content width and interactive controls must be tested at representative viewport sizes.

### 14.3 Accessibility

The implementation should follow recognised accessibility practices, including:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Appropriate contrast.
- Accessible forms.
- Descriptive links.
- Alternative text for meaningful images.
- Proper heading hierarchy.
- Reduced-motion support where appropriate.

Accessibility must be considered during component development rather than postponed until launch.

---

## 15. Integration boundaries and future extensibility

### 15.1 ADASSA ventures

The corporate website will serve as the public gateway to ADASSA ventures.

Initial venture references may include:

- ADASSA Store.
- ADASSA Academy.
- ADASSA Finance.
- Future engineering and technology ventures.

Each venture retains its own functional responsibilities.

### 15.2 Future engineering and software initiatives

The architecture should permit future links and content for:

- Engineering services.
- Enterprise software.
- JMTS-related initiatives.
- Research publications.
- Artificial intelligence research.
- Innovation programmes.

Their inclusion as corporate content does not automatically authorise implementation of their operational systems within this website.

### 15.3 Future integration decisions

Any future integration must have an explicit design covering:

- Business purpose.
- Ownership.
- Authentication.
- Data exchange.
- Security.
- Privacy.
- Failure handling.
- Cost.
- Maintenance.

Do not introduce cross-venture integration merely for architectural convenience.

---

## 16. Architecture decisions and constraints

| Decision | Initial position |
|---|---|
| Static-site generator | Retain Jekyll |
| Public hosting | GitHub Pages |
| Edge services | Cloudflare |
| Frontend language | HTML5, CSS3 and JavaScript |
| JavaScript architecture | Browser-native ES modules |
| Frontend framework | No new framework initially |
| Corporate authentication | Firebase Authentication |
| Corporate Firebase project | Separate project, proposed `adassa-website` |
| Initial account model | Independent venture accounts |
| Corporate content storage | Jekyll Markdown and YAML |
| Dynamic database | Only when justified |
| Backend processing | Cloud Functions only when justified |
| Development model | Feature branches and pull requests |
| Testing | Local builds, browser checks and relevant automated tests |
| Deployment | GitHub Actions and GitHub Pages |

These decisions establish the initial direction. Material changes require review and documentation.

---

## 17. Implementation sequence

The architecture should be implemented in stages.

### Stage 1: Foundation

- Complete repository assessment.
- Establish technical architecture.
- Define development backlog.
- Confirm current build and deployment behaviour.

### Stage 2: Corporate website structure

- Refine site configuration.
- Introduce corporate navigation.
- Establish reusable layouts and components.
- Organise structured website data.
- Preserve existing content and working URLs.

### Stage 3: Corporate presentation

- Establish design tokens.
- Implement responsive styling.
- Develop corporate homepage.
- Build approved corporate sections.
- Review existing images and media.

### Stage 4: Hosting and security

- Review Cloudflare configuration.
- Review GitHub Actions.
- Improve security headers.
- Introduce CSP in report-only mode.
- Review third-party integrations.

### Stage 5: Authentication

- Establish separate Firebase corporate project.
- Configure approved authentication providers.
- Implement account lifecycle functionality.
- Test authentication and security.

### Stage 6: Quality assurance and launch

- Conduct functional testing.
- Review accessibility.
- Review performance.
- Verify privacy disclosures.
- Conduct production deployment checks.

The sequence may be adjusted through documented project decisions.

---

## 18. Architectural governance

The following rules apply to future development.

1. Do not replace Jekyll without a documented justification and approval.
2. Do not introduce unnecessary frameworks or infrastructure.
3. Do not merge unrelated venture applications into the corporate website.
4. Do not reuse the ADASSA Store Firebase project for corporate authentication.
5. Do not implement cross-venture SSO without approval.
6. Do not expose privileged credentials in public assets.
7. Do not make untested changes directly to production.
8. Preserve existing working URLs unless redirects are deliberately planned.
9. Test security rules using emulators before production use.
10. Update architecture documentation when material decisions change.

---

## 19. Current implementation versus target architecture

The following distinction is important.

### Existing implementation

The repository currently contains:

- A Jekyll static website.
- Existing layouts and includes.
- Existing CSS and JavaScript assets.
- Corporate and product-oriented content.
- Existing blog functionality.
- An existing contact form integration.
- Existing analytics references.
- A GitHub Pages deployment workflow.

### Proposed target architecture

The following are design objectives and must not be assumed to exist yet:

- The redesigned corporate navigation and page structure.
- The new reusable component organisation.
- The proposed structured venture and capability data.
- A separate corporate Firebase project.
- Corporate Firebase Authentication.
- Any new Firestore data model.
- New Cloud Functions.
- The refined security-header and CSP configuration.
- The complete automated quality-assurance pipeline.

Implementation must verify each capability before treating it as complete.

---

## 20. Conclusion

The ADASSA website should evolve through a controlled improvement of its existing Jekyll architecture.

The combination of Jekyll, GitHub Pages and Cloudflare provides a practical foundation for the public corporate website.

Firebase can support authentication and selected dynamic capabilities without turning the corporate website into an unnecessarily complex application.

The architecture deliberately favours simplicity, clear responsibility boundaries, security, maintainability and incremental development.

The objective is to establish a robust corporate digital presence that can grow alongside ADASSA Enterprise Solutions without compromising the independence of its ventures.

---

**End of Technical Architecture**
