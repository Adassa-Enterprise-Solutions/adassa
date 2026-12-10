# ADASSA Enterprise Solutions
## Corporate Website — Project Foundation

**Document status:** Initial approved project baseline

**Project:** ADASSA Website

**Repository:** Adassa-Enterprise-Solutions/adassa

**Production URL:** https://adassa.com.jm/

**Hosting:** GitHub Pages and Cloudflare

**Static site generator:** Jekyll

**Document purpose:** Establish the corporate website's purpose, scope, architecture principles, governance and development direction.

---

## 1. Corporate Identity

ADASSA Enterprise Solutions is the corporate identity for a growing engineering, enterprise technology and innovation organisation.

The company aims to combine engineering expertise, enterprise software, technology solutions and research to address business and institutional needs, initially in Jamaica and the wider Caribbean.

The corporate website will communicate this identity and provide a central gateway to ADASSA's ventures, capabilities, publications and corporate information.

### 1.1 Corporate positioning

**ADASSA Enterprise Solutions**

Engineering, enterprise technology and innovation.

### 1.2 Corporate objectives

The website should:

1. Establish a credible corporate presence.
2. Communicate the organisation's engineering and technology capabilities.
3. Present current and future ADASSA ventures.
4. Publish corporate news, insights and research.
5. Provide clear channels for business enquiries and collaboration.
6. Provide optional user registration for approved corporate website features.
7. Support the organisation's long-term development into a Caribbean engineering and enterprise technology company.

---

## 2. Website Purpose and Scope

The corporate website is the public-facing gateway to ADASSA Enterprise Solutions.

It is not intended to replace the websites or operational systems of individual ADASSA ventures.

### 2.1 In scope

- Corporate homepage and identity.
- About ADASSA.
- Engineering capabilities.
- Enterprise technology capabilities.
- Innovation and research.
- Corporate ventures and affiliated initiatives.
- News, insights and publications.
- Contact and business enquiries.
- Privacy policy and terms of use.
- Optional corporate website registration.
- Email/password and Google authentication.
- Corporate website security, hosting and deployment.
- Search-engine optimisation and accessibility.

### 2.2 Out of scope unless separately approved

- ADASSA Store commerce and merchant operations.
- ADASSA Academy learning management.
- ADASSA Finance lending and financial-product processing.
- JMTS operational functionality.
- Customer relationship management systems.
- Enterprise resource planning functionality.
- A unified cross-venture identity and single sign-on system.
- An advanced corporate customer portal.
- An integrated AI assistant.
- Replacement of existing venture websites.

These systems may be linked or integrated in future projects, but the corporate website must not become an uncontrolled replacement for them.

---

## 3. Corporate Website Navigation

The approved initial navigation is:

1. Home
2. About ADASSA
3. Engineering
4. Enterprise Technology
5. Innovation & Research
6. Our Ventures
7. News & Insights
8. Contact

Navigation may be refined during implementation, provided the corporate information architecture and approved scope are preserved.

### 3.1 Homepage content

The homepage should communicate the corporate identity rather than function primarily as a product-promotion page.

Its principal sections should include:

- Corporate introduction and positioning.
- Engineering capabilities.
- Enterprise technology capabilities.
- Innovation and research.
- Featured ventures.
- Corporate news and insights.
- Contact and collaboration opportunities.

The existing Academy and Store promotional carousel is not the target homepage design.

---

## 4. Ventures

The corporate website will provide an overview and links to ADASSA ventures.

Initial venture references include:

- ADASSA Store.
- ADASSA Academy.
- ADASSA Finance.
- Engineering and enterprise software initiatives.
- Future technology and innovation ventures.

Each venture retains responsibility for its own operational website, application, users and business processes.

The corporate website may describe and link to these ventures without assuming ownership of their operational workflows.

---

## 5. Hosting and Technical Architecture

### 5.1 Hosting architecture

The approved hosting arrangement is:

**Visitors → Cloudflare → GitHub Pages → GitHub repository**

Cloudflare will provide the domain-facing services, including DNS, HTTPS/TLS, CDN and appropriate security controls.

GitHub Pages will host the generated static website.

GitHub Actions will build and deploy the website from the approved production branch.

### 5.2 Core technology stack

| Component | Technology |
|---|---|
| Static site generator | Jekyll |
| Templates | Liquid |
| Markup | HTML5 |
| Styling | CSS3 |
| Browser functionality | Vanilla JavaScript / ES modules |
| Authentication | Firebase Authentication |
| Optional application data | Firebase Firestore |
| Optional backend functions | Firebase Cloud Functions |
| Source control | Git and GitHub |
| CI/CD | GitHub Actions |
| Hosting | GitHub Pages |
| DNS, CDN and edge security | Cloudflare |

The existing Jekyll architecture will be retained and improved incrementally.

A wholesale framework replacement is not justified by the current requirements.

### 5.3 Firebase project separation

The corporate website will use a dedicated Firebase project.

The corporate website must not reuse the ADASSA Store Firebase project (`adassa-store-dfdd1`).

The initial identity strategy is independent accounts:

- Corporate website accounts.
- ADASSA Store accounts.
- ADASSA Academy accounts.
- ADASSA Finance accounts.

There will be no automatic account sharing or cross-venture single sign-on in the initial implementation.

### 5.4 Public access

Public browsing must not require registration.

Registration is optional and will only be required for features that genuinely need an authenticated user.

---

## 6. Authentication Principles

The planned corporate website registration methods are:

- Email and password.
- Google sign-in.

Authentication will use Firebase Authentication in the dedicated corporate Firebase project.

Implementation must include:

- Registration and sign-in flows.
- Sign-out.
- Password recovery.
- Email verification where appropriate.
- Authentication-state handling.
- Clear user feedback.
- Secure handling of authentication errors.
- Appropriate account and privacy information.

No authentication secrets or privileged service credentials may be committed to the public repository.

Authentication must be tested using an appropriate development environment before production activation.

---

## 7. Security and Privacy

Security must be considered throughout development rather than added only at launch.

### 7.1 Website and hosting security

The implementation should include:

- HTTPS.
- Appropriate Cloudflare security controls.
- Content Security Policy.
- HTTP Strict Transport Security.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- Appropriate framing restrictions.
- Secure external-resource handling.
- Dependency monitoring and updates.

CSP should initially be evaluated in report-only mode before enforcement.

### 7.2 Application security

Where applicable:

- Validate and constrain user input.
- Prevent cross-site scripting.
- Avoid unsafe HTML injection.
- Protect against open redirects.
- Apply appropriate Firebase security rules.
- Use Firebase App Check where justified.
- Keep privileged credentials out of browser code.
- Minimise collection and retention of personal information.

### 7.3 Privacy

The privacy policy must accurately describe the information collected and the services used by the corporate website.

It must be reviewed before introducing registration or additional personal-data processing.

Appropriate account-management and data-deletion procedures must be established.

---

## 8. Design Principles

The corporate website should have a modern corporate and technology-oriented visual identity.

The design should be:

- Professional.
- Responsive.
- Accessible.
- Consistent.
- Fast-loading.
- Easy to navigate.
- Maintainable.
- Suitable for desktop, tablet and mobile devices.

The ADASSA corporate brand should be visually distinct from individual venture identities while maintaining a recognisable relationship between them.

Existing assets may be retained where appropriate, but should not constrain the new corporate design.

---

## 9. Software Architecture Principles

The implementation should favour:

1. Simplicity over unnecessary complexity.
2. Modular and reusable Jekyll components.
3. Structured content and configuration.
4. Semantic HTML.
5. Separation of content, presentation and behaviour.
6. Minimal external dependencies.
7. Progressive enhancement.
8. Maintainable JavaScript.
9. Reusable responsive CSS.
10. Incremental implementation and testing.

Navigation, ventures and capabilities should be represented as structured data where this improves consistency and maintainability.

The architecture should remain suitable for a small development team and should not introduce unnecessary frameworks or services.

---

## 10. Development Phases

### Phase 1 — Project Foundation

- Inspect the existing repository.
- Establish the working development branch.
- Verify the current Jekyll build.
- Document the repository assessment.
- Establish the technical architecture.
- Define corporate information architecture.
- Establish the development backlog.

### Phase 2 — Corporate Website Redesign

- Establish corporate branding.
- Redesign the homepage.
- Implement the approved navigation.
- Develop corporate pages.
- Present capabilities and ventures.
- Improve responsive layouts.
- Review existing content and assets.

### Phase 3 — Hosting and Security

- Review Cloudflare configuration.
- Review GitHub Pages deployment.
- Improve CI validation.
- Configure security headers.
- Evaluate and enforce CSP.
- Review dependencies and external services.
- Validate production deployment.

### Phase 4 — Corporate Registration

- Establish the dedicated Firebase project.
- Configure email/password authentication.
- Configure Google authentication.
- Implement registration and sign-in interfaces.
- Test account management and recovery.
- Review privacy and security implications.

### Phase 5 — Content, Quality and Launch

- Complete corporate content.
- Review legal documents.
- Improve SEO metadata.
- Conduct accessibility testing.
- Conduct cross-browser and responsive testing.
- Perform production acceptance testing.
- Approve and deploy the completed website.

---

## 11. Development Governance

The following rules govern the project:

1. The existing production website must remain operational during development.
2. Work must be performed on feature branches.
3. Changes should be committed in logical units.
4. Pull requests should be used for production-bound changes.
5. Builds and relevant tests must pass before merging.
6. Production deployment must not occur without explicit approval.
7. Existing working integrations must not be removed without review.
8. Changes to ADASSA Store, Academy, Finance or JMTS must be handled as separate work unless explicitly approved.
9. Scope expansions must be discussed before implementation.
10. Documentation must be updated when architectural decisions change.

### 11.1 Development environment

The current development environment has successfully built and served the existing Jekyll site locally.

The current working branch is:

`feature/phase-1-project-foundation`

The production branch remains:

`main`

No production changes are authorised by this document.

---

## 12. Initial Repository Baseline

The repository currently contains:

- Jekyll 3.10.0.
- Liquid layouts and includes.
- Existing corporate and blog pages.
- Existing CSS and JavaScript assets.
- A legacy Academy/Store homepage carousel.
- A Brevo contact form integration.
- Google reCAPTCHA integration.
- Google Analytics integration.
- GitHub Pages deployment workflow.
- Existing privacy policy and terms.
- AGPL-3.0 licence.

The baseline production build and local HTTP smoke test completed successfully before implementation of the redesign.

The existing login JavaScript is incomplete and is not a working Firebase authentication implementation.

The existing `Gemfile.lock` is ignored by Git. Dependency and CI compatibility must be verified before deciding how to track it.

---

## 13. Initial Architectural Decisions

| Decision | Approved direction |
|---|---|
| Corporate brand | ADASSA Enterprise Solutions |
| Corporate domain | adassa.com.jm |
| Static site generator | Retain Jekyll |
| Hosting | GitHub Pages and Cloudflare |
| Frontend | HTML, CSS and vanilla JavaScript |
| Authentication | Firebase Authentication |
| Registration methods | Email/password and Google |
| Firebase separation | Dedicated corporate project |
| Account strategy | Independent venture accounts initially |
| Public browsing | No registration required |
| Design direction | Modern corporate / technology |
| Development approach | Incremental and modular |
| Production deployment | Controlled through GitHub Actions |

---

## 14. Change Control

This document establishes the initial project baseline.

Any material change to the website's purpose, scope, architecture, account strategy, hosting arrangement or venture boundaries should be explicitly reviewed and documented.

The project should evolve through deliberate engineering decisions rather than unrelated feature additions.

---

**End of Project Foundation**
