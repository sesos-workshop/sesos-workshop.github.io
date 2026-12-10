# SESoS Workshop Website

<img src="2027/img/logo-sesos2027.png" alt="SESoS 2027 Logo" width="200" align="right" />

**Official website repository for the International Workshop on Software Engineering for Systems-of-Systems and Software Ecosystems (SESoS)**

A comprehensive, historical archive of workshop websites spanning from 2013 to 2027, maintained as a static website on GitHub Pages.

---

## 📋 Overview

The Software Engineering for Systems-of-Systems and Software Ecosystems (SESoS) is an international workshop that brings together researchers and practitioners to discuss advances in software engineering for complex systems. This repository serves as the official hub for workshop information, submissions, and historical materials.

**Current Edition:** [SESoS 2027](./2027/)

## 📁 Repository Structure

```
.
├── index.html                 # Main entry point and landing page
├── README.md                  # This file
├── about/                     # Workshop overview and history
├── 2027/                      # Current workshop edition
│   ├── index.html            # Workshop homepage
│   ├── dates.html            # Important dates and schedule
│   ├── topics.html           # Call for papers and topics
│   ├── submission.html       # Submission guidelines
│   ├── committee.html        # Program committee
│   ├── organizers.html       # Workshop organizers
│   ├── style.css             # Styling for 2027 edition
│   └── img/                  # Images and logos
├── 2013-2026/                # Archived workshop editions
└── wdds/, wdes/              # Related workshop materials
```

## 🚀 Quick Start

### View Online
Visit the live website: **[sesos-workshop.github.io](https://sesos-workshop.github.io)**

### Preview Locally
Since this is a static website, you can preview it locally using any method:

**Option 1: Using Python (Python 3.x)**
```bash
cd sesos-workshop.github.io
python -m http.server 8000
# Open http://localhost:8000 in your browser
```

**Option 2: Using Node.js**
```bash
npx http-server
# Open http://localhost:8080 in your browser
```

**Option 3: Using Ruby**
```bash
ruby -run -ehttpd . -p8000
# Open http://localhost:8000 in your browser
```

**Option 4: Using PHP**
```bash
php -S localhost:8000
# Open http://localhost:8000 in your browser
```

## ✏️ Editing & Contributing

### For Current Edition (2027)

The 2027 workshop website is in `/2027/`. To make changes:

1. **Edit HTML pages:**

   ```bash
   # Main pages
   2027/index.html
   2027/dates.html
   2027/topics.html
   2027/submission.html
   2027/committee.html
   2027/organizers.html
   ```

2. **Update styling:**
   - Modify `2027/style.css` for all visual changes

3. **Add or update images:**
   - Place images in `2027/img/`
   - Use relative paths: `img/image-name.png`

4. **Test locally** before committing (see Preview Locally section)

5. **Commit and push:**

   ```bash
   git add .
   git commit -m "Update 2027 workshop information"
   git push origin main
   ```

### For Archived Editions (2013-2026)

The year folders (2013-2026) are **historical archives** and should remain unchanged unless:
- Fixing broken links or missing assets
- Correcting factual errors requested by workshop organizers
- Updating references for accessibility

**Do not** restructure archived editions or modify their core content.

### Best Practices

✅ **DO:**
- Use **relative links** for internal navigation (e.g., `../2027/index.html`)
- Keep **local CSS and images** within year directories
- Maintain **consistent directory structure** across editions
- Test all **links and assets locally** before publishing
- Write **descriptive commit messages**

❌ **DON'T:**
- Use **absolute URLs** for internal links
- Break the **year-based directory structure**
- Modify **archived editions** (2013-2026) without approval
- Commit **large binary files** (images >500KB)
- Include **environment-specific paths**

## 🔗 Key Pages

| Page | Purpose | Location |
|------|---------|----------|
| Home | Workshop overview and current info | `/` or `index.html` |
| About | Workshop history and background | `/about/` |
| 2027 Edition | Current workshop details | `/2027/` |
| Dates | Important dates and deadlines | `/2027/dates.html` |
| Topics | Call for papers and research topics | `/2027/topics.html` |
| Submission | Author guidelines and submission process | `/2027/submission.html` |
| Committee | Program committee members | `/2027/committee.html` |
| Organizers | Workshop organizers and contacts | `/2027/organizers.html` |

## 📦 Site Structure & Technologies

- **Static HTML** - No server-side processing required
- **Self-contained pages** - Each year folder is independent
- **Local CSS & images** - All assets are version-controlled
- **Relative links** - Works with any hosting service

## 🌐 Deployment

This repository is deployed to **GitHub Pages**:
- **URL:** https://sesos-workshop.github.io
- **Source:** Main branch (`main`)
- **Updates:** Automatic on each push to `main`

### Deploy to Other Platforms

Since this is a fully static website, it can be deployed to:
- **GitHub Pages** (current)
- **Netlify** - Connect repository for auto-deployment
- **Vercel** - Direct integration with GitHub
- **Any HTTP server** - Apache, Nginx, etc.

No build process or server-side runtime required!

## 📞 Maintenance & Support

### Common Tasks

**Add a new conference year:**
1. Create new year directory (e.g., `2028/`)
2. Copy structure from previous year
3. Update content and links
4. Update `index.html` to link to new edition

**Update 2027 information:**
- Edit files directly in `2027/` directory
- Keep CSS in `2027/style.css`
- Store images in `2027/img/`

**Fix broken links:**
- Search for broken link across files
- Update with correct relative path
- Test locally before committing

### File Naming Conventions

- **HTML files:** lowercase with hyphens (e.g., `submission.html`)
- **Images:** descriptive names with extensions (e.g., `logo-sesos2027.png`)
- **CSS:** one file per year (e.g., `2027/style.css`)
- **Directories:** year-based or descriptive lowercase (e.g., `about/`, `2027/`, `img/`)

## 📝 License & Attribution

This repository contains workshop materials and may have different licenses per year. Please check individual year directories or contact the workshop organizers for licensing information.

**Workshop Information:** [sesos-workshop.github.io](https://sesos-workshop.github.io)

---

**Last Updated:** December 2026  
**Repository:** [sesos-workshop/sesos-workshop.github.io](https://github.com/sesos-workshop/sesos-workshop.github.io)
