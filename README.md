# BCSL504 Web Technology Lab Assignment 1
## Multi-Page Personal Resume & Bio-Data Website — Bhagyashree Hosamani

A professional, attractive, responsive, multi-page student portfolio and resume website built using **HTML5**, **CSS3**, **JavaScript**, and **jQuery** for college practical lab evaluation.

---

### Student Details
- **Full Name:** Bhagyashree Hosamani
- **Degree & Branch:** Bachelor of Engineering in Computer Science and Engineering (3rd Year)
- **College:** PES Institute of Technology and Management, Shivamogga
- **District / State:** Vijayapura, Karnataka, India
- **Languages Known:** Kannada and English
- **Career Objective:** To improve my technical knowledge, develop my programming skills and build a successful career.
- **Academic Project:** FreshKeep – Smart Household Grocery Inventory and Expiry Management System

---

### Project Folder Structure
```text
resume-website/
│
├── index.html          # Page 1: Home (Hero, welcome, objective, profile photo)
├── about.html          # Page 2: About Me (Bio-data table, personal background, hobbies)
├── education.html      # Education Page (PESITM Shivamogga 3rd Year CSE timeline & grades)
├── skills.html         # Skills & Projects Page (Technical skills, progress bars, FreshKeep project)
├── resume.html         # Resume Page (Professional CV layout with print/PDF export)
├── contact.html        # Contact Page (Contact details, social links, validated form)
│
├── css/
│   └── style.css       # Common stylesheet (Soft pink, white, light purple, dark text)
│
├── js/
│   ├── script.js       # Custom JavaScript & jQuery animations/validations
│   └── (jQuery CDN)    # Official jQuery 3.7.1 loaded via CDN
│
└── images/
    └── profile.jpg     # Profile photograph (Easily replaceable)
```

---

### Step-by-Step User Guide

#### 1. How to Download or Export the Project
- Download the project folder as a ZIP archive.
- Extract the ZIP archive to your local computer directory.

#### 2. How to Open it in Visual Studio Code
- Open **Visual Studio Code**.
- Click **File > Open Folder...** and select the extracted `resume-website` folder.
- You will see all HTML pages, CSS styles, JavaScript scripts, and images.

#### 3. How to Run It on Your Computer
- Simply double-click `index.html` to open it directly in any web browser (Chrome, Firefox, Edge, Safari).
- Alternatively, right-click `index.html` and choose **"Open with Live Server"** in VS Code for instant local preview.

#### 4. How to Add or Replace Your Profile Photo
- Take your own passport-style photograph.
- Rename it to `profile.jpg`.
- Place it inside the `images/` folder, replacing the existing `images/profile.jpg` file.

#### 5. How to Edit Your Personal Information
- Open any `.html` file (e.g., `contact.html`, `resume.html`, `about.html`) in VS Code.
- Search for placeholder text such as **"[Enter Email Address]"**, **"[Enter Phone Number]"**, or **"[Enter CGPA]"**.
- Update the text with your actual details. Save the file (`Ctrl+S` or `Cmd+S`).

#### 6. How to Test All Six Pages
- Open `index.html` in your browser.
- Use the navigation bar (**Home | About Me | Education | Skills & Projects | Resume | Contact**) to navigate between all pages.
- Test the mobile menu drawer on smaller screen sizes.
- On `resume.html`, click the **"Print / Save PDF"** button to test browser printing and PDF generation.
- On `contact.html`, test the JavaScript and jQuery form validation by submitting empty fields or invalid emails.

#### 7. How to Upload It to GitHub
1. Create a new repository on [GitHub](https://github.com) (e.g., named `resume-website`).
2. Open your terminal in the project folder and run:
   ```bash
   git init
   git add .
   git commit -m "BCSL504 Lab Assignment 1 - Bhagyashree Hosamani"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/resume-website.git
   git push -u origin main
   ```

#### 8. How to Host Using GitHub Pages
1. Go to your repository on GitHub.
2. Click on **Settings** > **Pages** (in the left sidebar).
3. Under **Build and deployment**, select **Source** as `Deploy from a branch`.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Within 1 minute, GitHub will publish your website.

#### 9. How to Obtain Your Live Website URL
- Once GitHub Pages finishes publishing, your public URL will appear at the top of the **Settings > Pages** tab in the format:
  `https://YOUR_USERNAME.github.io/resume-website/`
- Anyone in the world can open this public URL to view your live multi-page resume website.

---

### BCSL504 Lab Assignment 1 Compliance Checklist

- [x] Multi-page website created (`index.html`, `about.html`, `education.html`, `skills.html`, `resume.html`, `contact.html`).
- [x] Built using pure HTML5, CSS3, JavaScript, and jQuery (No React, Angular, Vue, TypeScript, Vite, or Node.js).
- [x] Soft pink, white, light purple, and dark text color scheme implemented in `css/style.css`.
- [x] Profile photograph section with replaceable placeholder (`images/profile.jpg`).
- [x] Consistent navigation bar and footer across all 6 pages with light lavender background.
- [x] jQuery loaded via official CDN before `js/script.js` on all pages.
- [x] JavaScript and jQuery used for mobile menu, form validation, resume printing, and animations.
- [x] Ready for static cloud hosting via GitHub Pages without any backend server.
- [x] Updated with Bhagyashree Hosamani, PESITM Shivamogga, 3rd Year CSE, and FreshKeep project.
