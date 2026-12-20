# BrightXR website

Plain HTML, CSS and JavaScript. No build step.

## Run in VS Code
1. Open the `brightxr` folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## Assets (`assets/`)
`hero-student-vr`, `ar-3d-labs`, `vr-experience`, `brighta-ai`, `axe-technology`, `classroom-learning`, `brightxr-team` (all `.webp`) are included.
**Missing: `brightxr-logo.webp`.** Add your original logo here. Until then a text wordmark shows in the header and footer, and the favicon is empty.

## Content to confirm before launch
- **Impact:** add verified figures as `<span data-count="1000" data-suffix="+"></span>`; they animate automatically.
- **Pricing:** the section links to https://brightxr.in (assumed from your email domain). Add verified plans or the exact pricing URL.
- **Testimonials, social links, Privacy Policy, Terms:** left out until approved content and URLs exist.
- **Contact form:** validates, then opens the visitor's email app (`mailto:`). For real submission, connect a backend or a form service.

## Update 2
- Contact form uses Web3Forms: paste your key in `config.js`. Until then it shows an honest "not available" message.
- Legal pages `privacy.html`, `terms.html`, `refund.html` need company-approved text (see the comment in each).
- Add confirmed feature cards in `#features`, and DPIIT or award badges in `#impact`, only after verification.
