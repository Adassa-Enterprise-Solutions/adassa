# ADASSA Website
## Development Backlog

**Document status:** Active development backlog — Phase 2 complete

**Project:** ADASSA Website

**Repository:** Adassa-Enterprise-Solutions/adassa

**Backlog date:** 10 December 2026

**Working branch:** feature/phase-2-corporate-foundation

---

## 1. Purpose

This document converts the approved ADASSA Website project foundation and technical architecture into an organised development backlog.

It defines the proposed development phases, priorities, tasks, dependencies and acceptance criteria.

The backlog is intended to:

- Guide implementation in a controlled sequence.
- Prevent unrelated work from disrupting the project.
- Establish measurable completion criteria.
- Preserve existing website functionality.
- Support incremental testing and review.
- Provide a record of approved and deferred work.

The backlog will evolve as requirements are refined and implementation decisions are approved.

---

## 2. Priority definitions

| Priority | Meaning |
|---|---|
| P0 | Essential foundation or blocking requirement |
| P1 | Required for the initial corporate website launch |
| P2 | Important enhancement following the initial launch |
| P3 | Future capability or longer-term initiative |

Priority describes implementation importance, not permission to begin work without appropriate review.

---

## 3. Development governance

All development should follow these rules:

1. Work from the approved project baseline.
2. Use feature branches for implementation.
3. Make changes in manageable increments.
4. Inspect existing code before replacing it.
5. Preserve existing functionality unless its replacement is approved.
6. Test locally before submitting changes.
7. Review changes before merging into `main`.
8. Avoid direct production changes.
9. Document material architectural decisions.
10. Do not expand scope without an explicit decision.

Each backlog item should be considered complete only when its acceptance criteria have been satisfied.

---

## 4. Phase 1 — Project Foundation

**Priority:** P0

**Objective:** Establish an accurate understanding of the repository and an agreed technical direction.

### Task 1.1 — Establish development environment

**Scope:**
- Confirm repository identity and working branch.
- Verify Ruby and Bundler.
- Install project dependencies.
- Confirm Jekyll version.
- Establish local development server.

**Acceptance criteria:**
- Repository and branch are verified.
- Dependencies install successfully.
- Jekyll production build succeeds.
- Local HTTP server responds successfully.
- Existing key pages render correctly.
- No production files are modified.

### Task 1.2 — Assess existing repository

**Scope:**
- Inspect existing source structure.
- Identify layouts, includes, assets and content.
- Inspect existing JavaScript.
- Review external dependencies.
- Review configuration and deployment workflow.
- Identify legacy functionality and technical risks.

**Acceptance criteria:**
- Repository assessment is documented.
- Existing functionality is distinguished from proposed functionality.
- Technical risks and limitations are recorded.

### Task 1.3 — Establish project architecture

**Scope:**
- Define hosting architecture.
- Define Jekyll responsibilities.
- Define frontend organisation.
- Define authentication boundaries.
- Define optional backend responsibilities.
- Establish security principles.

**Acceptance criteria:**
- Technical architecture is documented.
- Current implementation and target architecture are distinguished.
- Architectural decisions are recorded.

### Task 1.4 — Establish development backlog

**Scope:**
- Organise implementation into phases.
- Define priorities.
- Establish task acceptance criteria.
- Identify dependencies and deferred work.

**Acceptance criteria:**
- Development phases are documented.
- Each major task has measurable completion criteria.
- Scope boundaries are explicit.

---

## 5. Phase 2 — Corporate Website Foundation

**Priority:** P0/P1

**Status:** COMPLETE — 10 December 2026

**Objective:** Establish the corporate website structure without prematurely implementing optional application functionality.

**Completion record:** Corporate metadata and SEO foundations, navigation, reusable layouts, structured website data and the five dedicated corporate pages have been implemented and validated. Desktop and mobile presentation has been visually reviewed and approved. Existing blog, article, contact and legal pages have been retained and checked.

### Task 2.1 — Review and refine website configuration

**Status:** Complete

**Scope:**
- Review `_config.yml`.
- Align site title and corporate identity.
- Review author and company metadata.
- Review URL and permalink settings.
- Review social links.
- Review SEO configuration.
- Review plugin requirements.

**Acceptance criteria:**
- Corporate identity is consistently represented.
- Existing required configuration remains functional.
- Production build succeeds.
- Existing public URLs are preserved or have an approved redirect plan.

### Task 2.2 — Establish corporate navigation

**Status:** Complete

**Scope:**
Introduce the approved navigation:

- Home.
- About ADASSA.
- Engineering.
- Enterprise Technology.
- Innovation & Research.
- Our Ventures.
- News & Insights.
- Contact.

**Acceptance criteria:**
- Navigation is consistent across applicable pages.
- Mobile navigation is usable.
- Keyboard navigation works.
- Active-page indication is appropriate.
- No existing important destination is unintentionally lost.

### Task 2.3 — Establish reusable layouts

**Status:** Complete

**Scope:**
- Review existing layouts.
- Refine the default layout.
- Establish standard corporate page layout.
- Refine article layout.
- Establish reusable page sections.

**Acceptance criteria:**
- Common page structure is centralised.
- Reusable components render correctly.
- Existing blog content remains accessible.
- Layout changes do not introduce broken pages.

### Task 2.4 — Introduce structured website data

**Status:** Complete

**Scope:**
Create and populate appropriate Jekyll data files:

- `_data/navigation.yml`
- `_data/ventures.yml`
- `_data/capabilities.yml`

**Acceptance criteria:**
- Navigation data is rendered correctly.
- Venture information is reusable.
- Capability information is reusable.
- Content is separated from presentation where practical.
- Invalid or incomplete data does not silently create broken links.

### Task 2.5 — Establish corporate page structure

**Status:** Complete

**Scope:**
Prepare the approved corporate destinations:

- About ADASSA.
- Engineering.
- Enterprise Technology.
- Innovation & Research.
- Our Ventures.
- News & Insights.
- Contact.

**Acceptance criteria:**
- Each approved destination has an appropriate page or planned content location.
- Page titles and metadata are appropriate.
- Navigation links resolve correctly.
- Content is consistent with the corporate positioning.

---

## 6. Phase 3 — Corporate Visual Design

**Priority:** P1

**Objective:** Transform the existing product-oriented presentation into a professional corporate identity.

### Task 3.1 — Establish design system

**Scope:**
- Define brand colours.
- Define typography.
- Define spacing and layout conventions.
- Define buttons, cards and other reusable elements.
- Define responsive breakpoints.

**Acceptance criteria:**
- Reusable CSS design tokens are established.
- Components follow consistent visual conventions.
- Styles remain maintainable.
- No unnecessary CSS framework is introduced.

### Task 3.2 — Redesign corporate homepage

**Scope:**
Develop the homepage around:

1. Corporate identity and positioning.
2. Engineering capabilities.
3. Enterprise technology.
4. Innovation and research.
5. ADASSA ventures.
6. Corporate engagement and contact.

**Acceptance criteria:**
- Homepage communicates the corporate purpose clearly.
- Approved navigation is present.
- Content is responsive.
- Links to ventures work.
- Presentation is consistent with the approved visual direction.

### Task 3.3 — Develop reusable corporate sections

**Scope:**
- Hero sections.
- Capability summaries.
- Venture presentation.
- Research and innovation summaries.
- Contact and engagement sections.

**Acceptance criteria:**
- Sections are reusable where appropriate.
- Content is maintainable.
- Images have appropriate alternative text.
- Components work on mobile and desktop.

### Task 3.4 — Review existing media

**Scope:**
- Review the existing logo assets.
- Identify obsolete product-oriented imagery.
- Identify appropriate corporate imagery.
- Optimise image formats and dimensions.
- Establish consistent image handling.

**Acceptance criteria:**
- Approved brand assets are used consistently.
- Unnecessary or outdated imagery is removed from redesigned pages.
- Images are appropriately sized and accessible.

---

## 7. Phase 4 — Corporate Content and SEO

**Priority:** P1

**Objective:** Establish credible, accurate corporate content and search-engine metadata.

### Task 4.1 — Develop corporate content

**Scope:**
Prepare content describing:

- ADASSA Enterprise Solutions.
- Corporate purpose.
- Engineering services.
- Enterprise technology capabilities.
- Innovation and research.
- Affiliated ventures.
- Corporate contact information.

**Acceptance criteria:**
- Content reflects the approved corporate positioning.
- Claims are accurate and supportable.
- No unapproved services or capabilities are represented as operational.

### Task 4.2 — Review SEO metadata

**Scope:**
- Page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Social sharing images.
- Structured data where justified.

**Acceptance criteria:**
- Important pages have appropriate metadata.
- Canonical URLs are correct.
- Social previews use suitable imagery.
- Sitemap generation works.
- No unintended duplicate or missing page metadata is introduced.

### Task 4.3 — Review editorial content

**Scope:**
- Align existing blog content with the corporate direction.
- Establish article categories.
- Define future research and insight publication conventions.

**Acceptance criteria:**
- Existing useful articles remain accessible.
- Editorial navigation is consistent.
- Article layouts work correctly.
- Publication metadata is valid.

---

## 8. Phase 5 — Hosting and Security

**Priority:** P0/P1

**Objective:** Establish a reliable and secure public delivery environment.

### Task 5.1 — Review GitHub Pages deployment

**Scope:**
- Review GitHub Actions workflow.
- Verify Ruby and Bundler compatibility.
- Review dependency installation.
- Review build output.
- Review deployment permissions.

**Acceptance criteria:**
- Workflow completes successfully.
- Failed builds do not proceed to deployment.
- Production deployment uses the approved branch and workflow.
- Build dependencies are reproducible.

### Task 5.2 — Review Cloudflare configuration

**Scope:**
- Review DNS.
- Verify GitHub Pages domain configuration.
- Review HTTPS and TLS.
- Review caching.
- Review redirects.
- Review applicable edge security settings.

**Acceptance criteria:**
- Production domain resolves correctly.
- HTTPS works.
- Required GitHub Pages verification remains valid.
- No unintended redirect or caching behaviour is introduced.

### Task 5.3 — Establish security headers

**Scope:**
Review and configure, where supported:

- Content-Security-Policy.
- Strict-Transport-Security.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- CSP frame-ancestors.

**Acceptance criteria:**
- Delivery mechanism for each header is verified.
- Header values are tested.
- No unsupported assumptions about GitHub Pages headers are made.
- Existing functionality remains operational.

### Task 5.4 — Establish Content Security Policy

**Scope:**
- Inventory external resource origins.
- Introduce report-only CSP.
- Review policy violations.
- Remove unnecessary dependencies.
- Refine and enforce the policy.

**Acceptance criteria:**
- Required resources are identified.
- Report-only violations are reviewed.
- The enforced policy supports approved website functionality.
- Unnecessary broad permissions are avoided.

### Task 5.5 — Review external dependencies

**Scope:**
Review Google Fonts, Bootstrap, analytics, Brevo, reCAPTCHA and other external services.

**Acceptance criteria:**
- Each dependency has an identified purpose.
- Unnecessary dependencies are removed.
- Required external origins are reflected in CSP.
- Failure of optional services does not disable unrelated pages.

---

## 9. Phase 6 — Corporate Authentication

**Priority:** P1/P2

**Objective:** Introduce optional corporate website registration and authentication.

This phase must not block the public corporate website launch unless a separate business requirement makes authentication essential.

### Task 6.1 — Establish separate Firebase project

**Scope:**
- Create or confirm the corporate Firebase project.
- Proposed project identity: `adassa-website`.
- Keep ADASSA Store project `adassa-store-dfdd1` independent.
- Configure approved application domains.

**Acceptance criteria:**
- Corporate Firebase project is separate.
- Store configuration remains unchanged.
- Project configuration is documented.
- No production Store data is affected.

### Task 6.2 — Configure authentication providers

**Scope:**
- Email/password authentication.
- Google authentication.
- Approved authorised domains.
- Email verification and password recovery.

**Acceptance criteria:**
- Both approved providers work.
- Invalid authentication attempts are handled appropriately.
- Public content remains accessible without registration.
- Account lifecycle operations are tested.

### Task 6.3 — Implement account interface

**Scope:**
- Registration.
- Sign-in.
- Sign-out.
- Password reset.
- Authentication status.
- User-facing error handling.

**Acceptance criteria:**
- Forms are accessible and responsive.
- Authentication errors are understandable.
- Unauthenticated visitors can browse public content.
- No privileged credentials are exposed.

### Task 6.4 — Establish account privacy and deletion

**Scope:**
- Define profile data requirements.
- Establish retention and deletion rules.
- Review privacy disclosures.
- Implement account deletion where required.

**Acceptance criteria:**
- Account data is minimised.
- Users receive appropriate privacy information.
- Deletion procedures are documented and tested.

---

## 10. Phase 7 — Optional Dynamic Services

**Priority:** P2/P3

**Objective:** Introduce dynamic functionality only when supported by approved requirements.

### Task 7.1 — Evaluate Firestore requirements

**Scope:**
Determine whether the corporate website genuinely requires persistent application data.

**Acceptance criteria:**
- Data requirements are documented.
- Data ownership is established.
- Security rules are designed.
- A database is introduced only if justified.

### Task 7.2 — Configure Firestore security

**Scope:**
- Define data access rules.
- Apply deny-by-default principles.
- Validate authenticated ownership.
- Test with Firebase Emulator Suite.

**Acceptance criteria:**
- Unauthorised access is rejected.
- Authorised operations work.
- Emulator tests pass.
- Production rules are reviewed before deployment.

### Task 7.3 — Evaluate Cloud Functions

**Scope:**
Identify operations that genuinely require trusted backend execution.

**Acceptance criteria:**
- Each function has a documented purpose.
- Input validation is implemented.
- Private credentials remain server-side.
- Error handling and operational costs are considered.

---

## 11. Phase 8 — Quality Assurance and Launch

**Priority:** P0/P1

**Objective:** Verify the corporate website before and after production deployment.

### Task 8.1 — Functional testing

**Scope:**
Test:

- Navigation.
- Corporate pages.
- Venture links.
- Contact forms.
- Blog and articles.
- Search, if implemented.
- Authentication, if implemented.

**Acceptance criteria:**
- Critical user journeys work.
- No broken primary navigation links remain.
- Forms provide appropriate feedback.
- Interactive features behave as specified.

### Task 8.2 — Responsive testing

**Scope:**
Test desktop, laptop, tablet and mobile viewports.

**Acceptance criteria:**
- No significant horizontal overflow.
- Navigation works at supported widths.
- Text remains readable.
- Interactive elements are usable.
- Images scale appropriately.

### Task 8.3 — Accessibility testing

**Scope:**
- Semantic structure.
- Keyboard navigation.
- Focus visibility.
- Colour contrast.
- Form labels.
- Image alternatives.
- Heading hierarchy.

**Acceptance criteria:**
- Critical accessibility defects are addressed.
- Keyboard-only navigation is usable.
- Forms have appropriate labels and feedback.
- Meaningful images have suitable alternative text.

### Task 8.4 — Performance testing

**Scope:**
- Image optimisation.
- CSS and JavaScript loading.
- External request review.
- Page performance measurement.

**Acceptance criteria:**
- Performance is measured.
- Unnecessary requests are removed.
- Large assets are optimised.
- No avoidable frontend dependencies are introduced.

### Task 8.5 — Production launch verification

**Scope:**
- Deploy approved changes.
- Verify public domain.
- Verify HTTPS.
- Verify key pages.
- Verify navigation and forms.
- Review browser console errors.

**Acceptance criteria:**
- Production deployment succeeds.
- Public pages are accessible.
- Critical functions work.
- No release-blocking defects remain.
- Deployment outcome is recorded.

---

## 12. Deferred initiatives

The following are not part of the initial corporate website implementation unless separately approved:

- Cross-venture single sign-on.
- Unified ADASSA user database.
- Full customer relationship management.
- E-commerce and marketplace processing.
- Learning management functionality.
- Loan application and lending processing.
- Enterprise resource planning functionality.
- Advanced corporate user portal.
- AI assistant integrated into the website.
- Microservices architecture.
- Replacement of Jekyll with a frontend application framework.

These initiatives may be considered independently when their business requirements and technical implications are established.

---

## 13. Dependencies and sequencing

The principal implementation dependencies are:

| Work item | Depends on |
|---|---|
| Corporate navigation | Approved information architecture |
| Reusable layouts | Repository assessment |
| Structured data | Navigation and content model |
| Homepage redesign | Corporate identity and design direction |
| Corporate content | Approved capabilities and venture descriptions |
| SEO refinement | Page structure and content |
| Security headers | Hosting and external dependency review |
| CSP enforcement | Resource inventory and report-only testing |
| Authentication | Separate Firebase project and approved requirements |
| Firestore | Defined data requirements and security rules |
| Production launch | Functional, responsive and security testing |

The sequence may be adjusted where a dependency is resolved or a justified parallel task is identified.

---

## 14. Change control

A backlog change should record:

- Description of the proposed change.
- Business justification.
- Technical implications.
- Security and privacy implications.
- Priority.
- Dependencies.
- Acceptance criteria.
- Approval status.

New ideas should be recorded for consideration rather than automatically added to the active implementation scope.

---

## 15. Definition of Done

A development task is complete when:

1. The implementation satisfies its acceptance criteria.
2. Relevant tests have passed.
3. Existing affected functionality has been checked.
4. No known release-blocking defect remains.
5. Documentation is updated where necessary.
6. Changes have been reviewed.
7. The work is merged through the approved workflow.
8. Production deployment is completed only when the task requires it and has been authorised.

A successful local build alone does not constitute completion.

---

## 16. Conclusion

The development backlog establishes a practical route from the existing ADASSA website to the approved corporate website.

The work begins with repository and architectural foundations, proceeds through corporate structure and presentation, and then addresses hosting, security, authentication and quality assurance.

Optional backend services and larger venture integrations remain outside the initial scope until their requirements are established.

The guiding objective is disciplined, incremental development of a professional, secure and maintainable corporate website.

---

**End of Development Backlog**
