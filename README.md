# Website of the International Workshop on Software Engineering for Systems-of-Systems and Software Ecosystems (SESoS)

This repository contains the website and related archive for the **International Workshop on Software Engineering for Systems-of-Systems and Software Ecosystems (SESoS)**.

## Overview

SESoS is the result of the evolution and merger of two workshops: the *International Workshop on Software Engineering for Systems-of-Systems* (SESoS) and the *Workshop on Distributed Software Development, Software Ecosystems and Systems-of-Systems* (WDES), which evolved from the former *Workshop on Distributed Software Development* (WDDS). The SESoS workshop series initially focused on systems-of-systems (SoS), a class of systems that has been studied for several years within Systems Engineering and remains a relevant research topic, given the ever-increasing complexity and scale of contemporary systems, as well as the impact these systems can have on various application domains. The trend of software evolution and the unprecedented reliance of the economy and society on software-intensive systems have led many SoS to be fundamentally software-driven, i.e., software-intensive as well. On the other hand, the characteristics that make SoS unique are the same ones that pose significant challenges to both Systems Engineering and Software Engineering.

The WDES workshop series focused on SoS, ecosystems, and distribution. Software ecosystems (SECO) is also an important research topic in Software Engineering because it addresses social and technical issues, as well as the technical aspects of software development. The novelty of SECO lies in considering the dynamic, uncontrolled interplay between internal and external actors and artifacts that help maintain a common technological platform. However, the lack of analytical models and real-world case studies hampers the consolidation of a body of knowledge on the topic.

The primary goal of SESoS is to provide a forum for exchanging ideas and experiences, analyzing research and development challenges, discussing promising solutions, and proposing inspiring visions for the future of SoS and SECO.

**Current edition:** [SESoS 2027](./2027/), colocated with the [49th International Conference on Software Engineering (ICSE 2027)](https://conf.researchr.org/home/icse-2027) in Dublin, Ireland.

## Repository Structure

```plain
.
├── index.html                # Main entry point and landing page
├── README.md                 # This file
├── about/                    # Workshop overview and history
│   └── proceedings/          # WDDS and WDES proceedings volumes
├── 2027/                     # Current workshop edition
│   ├── index.html            # Workshop homepage
│   ├── dates.html            # Important dates
│   ├── topics.html           # Topics of interest
│   ├── submission.html       # Submission guidelines
│   ├── committee.html        # Program Committee
│   ├── organizers.html       # Workshop organizers
│   ├── style.css             # Styling for 2027 edition
│   └── img/                  # Images and logos
├── 2013-2026/                # Archived SESoS editions
├── wdds/                      
│   ├── 2007-2013             # Archived WDDS editions
└── wdes/
    └── 2013-2018             # Archived WDES editions
```

## Quick Start

### Preview Locally

Because the site is static, it can be previewed with any local browser or Web server.

## Editing & Contributing

### For Current Edition (2027)

The 2027 workshop website is in `/2027/`. To make changes:

1. Edit HTML pages:

   ```plain
   2027/index.html
   2027/dates.html
   2027/topics.html
   2027/submission.html
   2027/committee.html
   2027/organizers.html
   ```

2. Update styling:
   - Modify `2027/style.css` for all visual changes

3. Add or update images:
   - Place images in `2027/img/`
   - Use relative paths: `img/image-name.png`

4. Test locally before committing (see Preview Locally section)

5. Commit and push:

   ```bash
   git add .
   git commit -m "Update 2027 workshop information"
   git push origin main
   ```

### For Archived Editions (2013-2026)

The year folders (2013-2026) are historical archives and should remain unchanged unless:

- Fixing broken links or missing assets
- Correcting factual errors requested by workshop organizers
- Updating references for accessibility

**Do not** restructure archived editions or modify their core content.

### Best Practices

✅ Do:

- Use relative links for internal navigation (e.g., `../2027/index.html`)
- Keep local CSS and images within year directories
- Maintain consistent directory structure** across editions
- Test all links and assets locally** before publishing
- Write descriptive commit messages**

❌ Do not:

- Use absolute URLs for internal links
- Break the year-based directory structure
- Modify archived editions (2013-2026) without approval
- Include environment-specific paths

## Key Pages

| Page | Purpose | Location |
| :--- | :------ | :------- |
| Home | Workshop overview and current info | `/` or `index.html` |
| About | Workshop history and background | `/about/` |
| 2027 Edition | Current workshop details | `/2027/` |
| Dates | Important dates | `/2027/dates.html` |
| Topics | Non-exhaustive list of topics of interest | `/2027/topics.html` |
| Submission | Author guidelines and submission process | `/2027/submission.html` |
| Accepted Papers | Accepted papers to the current edition | `/2027/papers.html` |
| Committee | Program Committee members | `/2027/committee.html` |
| Organizers | Workshop organizers and Steering Committee members | `/2027/organizers.html` |

## Site Structure & Technologies

- Static HTML - No server-side processing required
- Self-contained pages - Each year folder is independent
- Local CSS & images - All assets are version-controlled
- Relative links - Works with any hosting service

## Deployment

This repository is currently deployed to [GitHub Pages](https://docs.github.com/en/pages):

- URL: [https://sesos-workshop.github.io](https://sesos-workshop.github.io)
- Source: Main branch (`main`)
- Updates: Automatic on each push to `main`

### Deploy to Other Platforms

As this is a fully static website, it can be deployed to:

- [GitHub Pages](https://docs.github.com/en/pages) (current)
- [Netlify](https://www.netlify.com) - Connect repository for auto-deployment
- [Vercel](https://vercel.com) - Direct integration with GitHub
- Any HTTP server - [Apache](https://httpd.apache.org), [Nginx](https://nginx.org), etc.

No build process or server-side runtime is required.

## Maintenance & Support

### Common Tasks

Add a new edition:

1. Create a new year directory (e.g., `2028/`)
2. Copy structure from previous year
3. Update content and links
4. Update [`index.html`](index.html) to link to new edition
5. Update [`about/index.html`](about/index.html) by including a new row at the top of the table that lists past SESoS editions.

Update 2027 information:

- Edit files directly in the `2027/` directory
- Keep CSS in [`2027/style.css`](`2027/style.css`)
- Store images in the `2027/img/` directory

Fix broken links:

- Search for broken links across files
- Update with the correct relative path
- Test locally before committing

### File Naming Conventions

- HTML files: lowercase with hyphens (e.g., `submission.html`)
- Images: descriptive names with extensions (e.g., `logo-sesos2027.png`)
- CSS: one file per year (e.g., `2027/style.css`)
- Directories: year-based or descriptive lowercase (e.g., `about/`, `2027/`, `img/`)

## License & Attribution

This repository contains workshop materials and may have different licenses per year. Check individual year directories or contact the workshop organizers for licensing information.

---

**Last updated:** December 2026  
**Repository:** [sesos-workshop/sesos-workshop.github.io](https://github.com/sesos-workshop/sesos-workshop.github.io)
