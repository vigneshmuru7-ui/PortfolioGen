# Portfolio Personalization Plan

**Purpose**: Track the changes needed to convert the current static portfolio into a personalized portfolio for the resume owner.

**Status**: Completed. Source files personalized for resume owner.

---

## Inputs Needed

- Resume PDF file path
- Full name
- Headline / role title
- Email
- Phone number
- Location
- GitHub link
- LinkedIn link
- Portfolio / personal website link
- Any project links not present in the resume
- Remove Team, Blog sections

---

## Planned Change Points

### 1. Home Section
- Replace current name with resume owner name
- Replace hero headline and typed roles
- Update social links
- Update contact card text
- Update hero image if needed

### 2. About Section
- Replace bio paragraphs with resume-based summary
- Update counters if resume supports them
- Update hobbies if user wants them kept
- Update profile image

### 3. Projects Section
- Replace project cards with projects from resume
- Update project titles, descriptions, technologies, links, and images

### 4. Skills Section
- Replace skill list and progress levels with resume-based skills
- Remove skills not present in resume if requested

### 5. Resume Section
- Replace current education, projects, and skills with resume-based content
- Update download link to the new resume PDF
- Update name, email, phone, and summary
- Resume view button and download button should both link to the new resume PDF. Resume view button should open the PDF in a new tab, while the download button should trigger a download of the PDF file.
- Resume will be stored in drive folder. That drive folder is anyone can access and download from drive link by clicking the download button. The resume view button will also open the same drive link in a new tab for users to view the resume online. This way, the resume can be easily updated in the future by replacing the file in the drive folder without needing to change any code or links in the portfolio source. The drive link will be set to allow anyone with the link to view and download the resume file. This approach simplifies resume management while ensuring that users can access the most up-to-date version of the resume through both the view and download options on the portfolio.
- Drive link is "https://drive.google.com/file/d/1u3wiXp5PvXbEFcpWCWin9AA9wisnuyYN/view?usp=sharing"

### 6. Contact Section
- Replace email, phone, and location
- Update social links
- Keep or remove EmailJS form depending on user preference

### 7. Optional Sections
- Team section: remove
- Blog section: remove
- Certificates section: keep or update based on resume certifications

### 8. Footer / Global Text
- Replace current owner name in footer
- Update copyright year if needed

---

## Verification Checklist

- [x] Resume PDF reviewed
- [x] Extracted details mapped to the right sections
- [x] Home updated
- [x] About updated
- [x] Projects updated
- [x] Skills updated
- [x] Resume updated
- [x] Contact updated
- [x] Optional sections handled
- [x] No TypeScript or compile errors
- [x] No stale owner references remain

---

## Change Log

### Pending
- None

### Extracted Resume Details
- Name: MANIKANDAN S
- Headline: Senior Java Backend Developer
- Email: manikandann916@gmail.com
- Phone: +91 7358504061
- Location: Chennai, Tamil Nadu
- LinkedIn: https://www.linkedin.com/in/manikandan-s-se
- Professional summary: Performance-driven Java Backend Developer with 5+ years of experience
- Current role: Senior Software Engineer at Standard Chartered GBS
- Previous role: Software Engineer at FA Software Service PVT. LTD.
- Key skills: Java, Spring Boot, Spring Data JPA, Microservices, RESTful APIs, AWS, Docker, CI/CD, PostgreSQL, Oracle, SQL Server, Git, Jenkins, Maven, Vue.js
- Professional projects:  Real-Time Onboarding System, Investigation Loss Mitigation Platform, Hospital Portal and personal projects like Easy Finance Tracker
- Education: MCA, B. S. Abdur Rahman University, Chennai, 8.17 CGPA
- Certifications: Pega CSSA, Pega CSA

### Completed Changes
- [src/components/Home.tsx](src/components/Home.tsx)
- [src/components/Home.css](src/components/Home.css)
- [src/components/About.tsx](src/components/About.tsx)
- [src/components/Projects.jsx](src/components/Projects.jsx)
- [src/components/projects.css](src/components/projects.css)
- [src/components/Skills.tsx](src/components/Skills.tsx)
- [src/components/Resume.tsx](src/components/Resume.tsx)
- [src/components/Contact.tsx](src/components/Contact.tsx)
- [src/components/Certificates.jsx](src/components/Certificates.jsx)
- [src/App.tsx](src/App.tsx)
- [src/components/Navbar.tsx](src/components/Navbar.tsx)
- [src/components/FloatingNav.tsx](src/components/FloatingNav.tsx)
- [public/resume.pdf](public/resume.pdf)
- [index.html](index.html)
- [README.md](README.md)

### Latest Update
- Expanded [src/components/Projects.jsx](src/components/Projects.jsx) from 1 project to multiple resume-based professional projects:
- Real-Time Onboarding System
- Investigation Loss Mitigation Platform
- Hospital Portal
- Easy Finance Tracker
- Removed Gallery section render flow and navbar tab for a professional-only website.
- Updated Home work links with GitHub URL: https://github.com/ManikandanBritto.
- Increased Home contact info card width to fit full email text cleanly.
- Updated Projects cards to keep project images and removed Code/Live action buttons.
- Added PEGA skill with workspace icon from pega.svg.
- Updated footer text to: "© 2026 PORTFOLIOGEN AI."
- Updated Home LeetCode URL to: https://leetcode.com/u/S_Manikandan/
- Updated Resume View/Download buttons to use new Google Drive folder file: https://drive.google.com/file/d/1ItXPgWIO5P_RwH75AKe4NI50-9iUo4R6/view?usp=sharing

### Current Owner State
- Manikandan details are now applied to the portfolio source.
- Resume View opens Google Drive in a new tab and Download uses the same file via direct download endpoint.
- The Projects section now has 4 resume-based projects.
- Home, About, Skills, Contact, Certificates, Navbar, FloatingNav, and footer are updated.
- Team and Blog sections are removed from rendered application flow.

### Validation Notes (April 8, 2026)
- Resume text was extracted from `Manikandan_CV_2026_V2.pdf` (2 pages) and used as source of truth.
- Build verification executed successfully after code updates.
- Stale owner reference scan on `src` shows old owner references removed.

---

## Notes

- This file will be updated before and after source edits so the portfolio changes can be verified later.
- When the resume is provided, the extracted details will be used as the source of truth for the static portfolio files.
