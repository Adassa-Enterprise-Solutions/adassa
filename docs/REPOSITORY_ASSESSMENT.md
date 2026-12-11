# ADASSA Website
## Repository and Existing System Assessment

**Document status:** Initial assessment

**Project:** ADASSA Website

**Repository:** Adassa-Enterprise-Solutions/adassa

**Assessment date:** 10 December 2026

**Production URL:** https://adassa.com.jm/

**Working branch:** feature/phase-1-project-foundation

---

## 1. Executive Summary

The existing ADASSA website is a functioning Jekyll-based static website hosted through GitHub Pages and fronted by Cloudflare.

The repository provides a useful starting point for the corporate website redesign. It contains working layouts, shared includes, stylesheets, JavaScript assets, corporate pages, blog functionality, a contact form and a GitHub Pages deployment workflow.

The existing site, however, reflects an earlier product-oriented presentation centred on ADASSA Store and ADASSA Academy.

The approved redesign will reposition the website as the corporate gateway for ADASSA Enterprise Solutions, communicating engineering, enterprise technology, innovation, research and affiliated ventures.

The assessment recommends retaining Jekyll and improving the existing implementation incrementally.

No production files were modified during this assessment.

---

## 2. Repository and Source Control

### 2.1 Repository identity

| Attribute | Value |
|---|---|
| GitHub organisation | Adassa-Enterprise-Solutions |
| Repository | adassa |
| Production branch | main |
| Development branch | feature/phase-1-project-foundation |
| Production domain | adassa.com.jm |
| Local project directory | ~/projects/adassa |

The local project directory resolves to:

`/media/desbenn/Windows-SSD/Projects/adassa`

### 2.2 Initial source control state

The repository was cloned from GitHub with a clean working tree.

The initial development branch was created without modifying the production branch.

The existing production deployment workflow responds to pushes to `main` and manual workflow dispatch.

### 2.3 Source control recommendations

- Continue using feature branches.
- Keep production changes isolated from development.
- Use pull requests for production-bound changes.
- Review changes before merging.
- Avoid committing generated build output.
- Track intentional project documentation.
- Review dependency lockfile policy before committing it.

---

## 3. Existing Technology Stack

| Component | Existing implementation |
|---|---|
| Static site generator | Jekyll 3.10.0 |
| Templating | Liquid |
| Markup | HTML |
| Styling | CSS |
| Browser JavaScript | JavaScript ES modules and conventional scripts |
| CSS framework | Bootstrap 4.6.2 |
| Icon libraries | Bootstrap Icons and Font Awesome |
| Search | Lunr.js 2.1.5 |
| Contact form | Brevo |
| CAPTCHA | Google reCAPTCHA v3 |
| Analytics | Google Analytics 4 |
| Source control | Git and GitHub |
| CI/CD | GitHub Actions |
| Hosting | GitHub Pages |
| Edge services | Cloudflare |

The existing architecture is static-first and does not require a wholesale framework replacement.

---

## 4. Local Build Environment

### 4.1 Verified environment

| Component | Observed version or state |
|---|---|
| Operating system | Ubuntu 24.04.5 |
| Ruby | 3.2.3 |
| RubyGems | 3.4.20 |
| Bundler | 4.0.23 |
| Jekyll | 3.10.0 |
| Jekyll Sass Converter | 1.5.2 |
| WEBrick | 1.9.2 |

### 4.2 Dependency installation

The existing Gemfile contains 14 direct dependencies.

Bundler successfully installed the dependency set, resulting in 47 installed gems.

The authoritative Jekyll version was verified using:

`bundle exec ruby -e 'require "jekyll"; puts Jekyll::VERSION'`

This returned:

`3.10.0`

### 4.3 Build verification

The following production build completed successfully:

`JEKYLL_ENV=production bundle exec jekyll build`

The generated `_site` directory contained the expected website output.

### 4.4 Local HTTP verification

The site was served locally using:

`JEKYLL_ENV=development bundle exec jekyll serve --host 127.0.0.1 --port 4002`

The local HTTP check returned:

`HTTP/1.1 200 OK`

The user also visually verified the principal website pages.

### 4.5 Dependency management observations

The repository contains a Gemfile but initially had no tracked Gemfile.lock.

Bundler generated a lockfile during dependency installation. The root `.gitignore` currently excludes it.

The lockfile reports Bundler 4.0.23 and multiple platform entries.

The GitHub Actions workflow currently selects Ruby 3.1.

Before adopting a tracked lockfile, the project should verify Ruby and Bundler compatibility between local development and GitHub Actions.

The existing globally installed Jekyll command also produced a dependency-version conflict. Development and build commands should therefore consistently use `bundle exec`.

---

## 5. Existing Repository Structure

### 5.1 Root-level files

The repository contains:

- `_config.yml`
- `Gemfile`
- `LICENSE`
- `README.md`
- `index.html`
- `blog.html`
- `category.html`
- `contact.html`
- `privacy-policy.html`
- `terms-and-conditions.html`
- `404.html`
- `feed.xml`
- `robots.txt`
- `CNAME`

Additional files include IDE metadata and domain-verification material.

### 5.2 Jekyll directories

| Directory | Existing purpose |
|---|---|
| `_data/` | Structured website data |
| `_drafts/` | Unpublished content |
| `_includes/` | Reusable Liquid and HTML components |
| `_layouts/` | Page layouts |
| `_posts/` | Blog articles |
| `assets/css/` | Stylesheets |
| `assets/js/` | Browser JavaScript |
| `assets/media/` | Logos, photographs and illustrations |
| `.github/workflows/` | Deployment automation |
| `docs/` | Project documentation being established |

### 5.3 Existing layouts

The current layout files are:

- `default-layout.html`
- `home-layout.html`
- `default-layout_404.html`
- `blog-layout.html`
- `post-layout.html`

The default layout provides the shared header, main content area and footer.

The homepage layout adds a Bootstrap carousel before the main page content.

The 404 layout uses a separate head include.

The blog and post layouts provide the existing blog presentation.

### 5.4 Existing includes

The repository contains reusable includes for:

- Header.
- Footer.
- Head metadata.
- 404 metadata.
- Navigation.
- Sidebar.
- Blog post lists.
- Pagination.
- Search.
- Social sharing.
- Disqus integration.
- Profile information.

The existing components provide a useful foundation for incremental refactoring.

---

## 6. Existing Website Configuration

The current `_config.yml` includes:

- Company name.
- Copyright information.
- Domain and contact details.
- Site title and author.
- Base URL and permalink configuration.
- Social links.
- Disqus configuration.
- Markdown configuration.
- Jekyll plugin configuration.
- Jekyll Admin configuration.

The current branding and metadata are not fully aligned with the approved ADASSA Enterprise Solutions corporate positioning.

The configuration should be revised during the redesign rather than changed indiscriminately during the assessment phase.

The existing social media references should also be reviewed for continued corporate relevance.

---

## 7. Existing Homepage and Navigation

### 7.1 Homepage

The current homepage uses `home-layout.html`.

It includes a Bootstrap carousel promoting:

- ADASSA Academy.
- ADASSA Store and fish-care products.

The homepage content contains a general statement about products and services for personal and business needs.

This presentation is no longer suitable as the principal corporate introduction.

### 7.2 Header navigation

The current header links to:

- Store.
- Academy.
- Blog.
- Contact.

### 7.3 Footer navigation

The footer includes:

- Academy.
- Store.
- DPB&A.
- Blog.
- Contact.
- Privacy Policy.
- Terms and Conditions.
- Social links.

### 7.4 Assessment

The existing navigation is functional but does not represent the approved corporate information architecture.

It should be redesigned to introduce ADASSA's corporate identity, capabilities, research and ventures.

---

## 8. Existing JavaScript

### 8.1 Main JavaScript

`assets/js/main.js` is currently empty.

### 8.2 Login JavaScript

`assets/js/login.js` contains an import of a `signIn` function from `main.js` and attempts to attach it to an element with ID `signIn`.

The referenced function is not implemented in the inspected file.

No HTML reference to `login.js` or an element with ID `signIn` was found in the repository search.

### 8.3 Firebase

No Firebase implementation was identified in the inspected JavaScript or HTML references.

There is no verified corporate Firebase Authentication implementation.

### 8.4 Assessment

The existing login script should be treated as incomplete legacy code.

It must not be considered a functioning registration or authentication feature.

The corporate authentication implementation should be designed and introduced as a separate development phase.

---

## 9. Existing External Integrations

### 9.1 Google Analytics

The head include loads Google Analytics 4 using measurement ID:

`G-VFVKEYTVDM`

The same analytics integration is present in the separate 404 head include.

The continued use of this property should be confirmed during the redesign.

### 9.2 Brevo contact form

The contact page integrates a Brevo form.

The inspected implementation includes:

- Brevo-hosted CSS.
- Brevo-hosted fonts.
- A Brevo form endpoint.
- Brevo JavaScript.
- Google reCAPTCHA v3.

The integration should be preserved initially and tested after layout and styling changes.

Its privacy disclosures and data-handling practices should be reviewed.

### 9.3 Google reCAPTCHA

The contact form loads Google's reCAPTCHA API.

The associated domain and service dependencies must be considered in the eventual Content Security Policy.

### 9.4 Bootstrap and jQuery

The footer loads:

- jQuery 3.5.1 slim.
- Bootstrap 4.6.2 JavaScript bundle.

The files are delivered through jsDelivr with Subresource Integrity attributes.

The redesign should assess whether these dependencies remain necessary, particularly if the existing Bootstrap carousel is removed.

### 9.5 Google Fonts and icon libraries

The existing stylesheets and pages reference externally hosted fonts and icon resources.

These resources should be inventoried and rationalised to reduce external dependencies and simplify CSP.

### 9.6 Disqus

A Disqus include exists in the repository.

The current configuration sets:

`disqus: false`

Its continued relevance should be reviewed rather than assuming that it is active.

---

## 10. SEO and Metadata

The existing head include supports:

- Page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Twitter card metadata.
- Site name.
- Page images.
- Favicon references.

The homepage currently has a generic product-oriented title and description.

The generated homepage also had empty social-sharing image metadata.

The redesign should establish consistent corporate metadata and meaningful social-sharing images.

The existing Jekyll SEO plugin should be evaluated alongside the custom metadata implementation to avoid duplicate or conflicting tags.

---

## 11. CSS and Responsive Design

The existing stylesheet inventory includes:

| File | Approximate lines |
|---|---:|
| `font-awesome.min.css` | 3 |
| `global.css` | 43 |
| `responsive.css` | 75 |
| `style.css` | 566 |
| `utility.css` | 130 |
| **Total** | **817** |

The existing stylesheets contain a mixture of general layout, visual styling, utility classes and responsive rules.

The redesign should retain useful existing styles while progressively introducing a coherent corporate design system.

Particular attention should be given to:

- Mobile navigation spacing.
- Responsive page layouts.
- Typography.
- Consistent spacing.
- Accessible contrast.
- Focus indicators.
- Image sizing and performance.
- Consistent component styling.

The existing CSS should not be replaced wholesale without a clear implementation and regression-testing plan.

---

## 12. Legal and Licensing

The repository contains:

- Privacy Policy.
- Terms and Conditions.
- AGPL-3.0 licence.

The legal pages require review in the context of the redesigned corporate website and planned registration functionality.

The existing licence should be reviewed before significant code redistribution or licensing changes.

No licence change is proposed as part of this assessment.

---

## 13. GitHub Actions and Deployment

### 13.1 Existing workflow

The repository has:

`.github/workflows/jekyll.yml`

The workflow:

1. Checks out the repository.
2. Configures Ruby 3.1.
3. Uses Bundler caching.
4. Configures GitHub Pages.
5. Builds the Jekyll website.
6. Uploads the Pages artifact.
7. Deploys the artifact to GitHub Pages.

### 13.2 Trigger conditions

The workflow runs on:

- Pushes to `main`.
- Manual workflow dispatch.

### 13.3 Permissions

The workflow defines:

- Contents read.
- Pages write.
- ID token write.

It also defines deployment concurrency controls.

### 13.4 Recommended improvements

- Add a separate pull-request validation workflow.
- Align Ruby and Bundler versions with the supported dependency environment.
- Verify lockfile compatibility.
- Add appropriate link, HTML and accessibility checks.
- Preserve the production-only deployment trigger.
- Require successful validation before production-bound changes are merged.

---

## 14. Security Assessment

The existing website uses multiple external services and browser-loaded resources.

The redesign should establish a deliberate security policy.

Areas requiring attention include:

1. Content Security Policy.
2. HTTPS and HSTS.
3. X-Content-Type-Options.
4. Referrer-Policy.
5. Permissions-Policy.
6. Frame restrictions.
7. External script and stylesheet integrity.
8. Form input handling.
9. Contact-form privacy and abuse protection.
10. Authentication security when Firebase is introduced.
11. Dependency updates.
12. Public repository secret management.

CSP should initially be deployed in report-only mode.

The policy should be based on actual resource requirements, not a permissive collection of wildcard sources.

Security headers should be implemented at the hosting or edge layer where appropriate.

No claim is made that a complete security audit has been performed.

---

## 15. Key Technical Findings

| ID | Finding | Priority |
|---|---|---|
| RA-01 | Existing Jekyll build succeeds locally | Baseline |
| RA-02 | Existing local website responds successfully | Baseline |
| RA-03 | Homepage remains product-oriented | High |
| RA-04 | Header navigation does not reflect corporate IA | High |
| RA-05 | Main JavaScript file is empty | Medium |
| RA-06 | Login implementation is incomplete | High before authentication |
| RA-07 | No corporate Firebase implementation exists | Planned |
| RA-08 | SEO metadata requires corporate revision | High |
| RA-09 | Homepage social-sharing images are missing | Medium |
| RA-10 | Multiple external integrations affect CSP | High |
| RA-11 | Contact form must be preserved and regression-tested | High |
| RA-12 | Ruby/Bundler CI compatibility requires verification | High |
| RA-13 | Gemfile.lock is ignored by Git | Medium |
| RA-14 | Legal pages require review | High before registration |
| RA-15 | CSS requires incremental modernisation | Medium |
| RA-16 | Pull-request validation workflow is absent | Medium |

---

## 16. Recommended Remediation Order

### First: Foundation and governance

- Establish project documentation.
- Confirm development branch and source-control practices.
- Verify build reproducibility.
- Establish CI validation.

### Second: Corporate presentation

- Update corporate identity and metadata.
- Introduce structured navigation.
- Redesign the homepage.
- Introduce corporate capabilities and ventures.
- Develop responsive corporate layouts.

### Third: Technical quality

- Rationalise external dependencies.
- Review CSS and JavaScript.
- Improve accessibility.
- Improve SEO and social metadata.
- Review existing forms and legal disclosures.

### Fourth: Hosting and security

- Review Cloudflare configuration.
- Establish security headers.
- Evaluate CSP.
- Improve automated checks.
- Test production deployment safely.

### Fifth: Authentication

- Establish the dedicated Firebase project.
- Implement approved registration methods.
- Review data protection and privacy.
- Test account lifecycle and security.

---

## 17. Assessment Limitations

This assessment is based on repository inspection, local dependency installation, a successful Jekyll production build, a local HTTP response and user-reported browser verification.

It is not a full:

- Penetration test.
- Accessibility audit.
- Performance audit.
- Legal review.
- Cloudflare configuration audit.
- Firebase security audit.
- Production infrastructure audit.

These activities must be undertaken at the appropriate implementation stages.

---

## 18. Conclusion

The existing ADASSA website is a viable foundation for the approved corporate redesign.

The Jekyll architecture, shared layouts, includes, content structure and GitHub Pages workflow provide a practical starting point.

The recommended strategy is to retain the existing platform, modernise it incrementally and introduce new capabilities only when their requirements and security implications have been established.

The principal transformation is not a change of static-site technology. It is the evolution of the website from a product-oriented online presence into a professional corporate gateway for ADASSA Enterprise Solutions.

---

**End of Repository Assessment**
