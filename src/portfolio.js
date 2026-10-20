/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 1000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "S Mohammed Shameem",
  title: "Hi all, I'm Shameem",
  subTitle: emoji(
    "Mobile Software Engineer with 4+ years of experience building production-grade iOS (Swift), Android (Kotlin), and Flutter applications across healthcare, logistics, and e-commerce domains. Passionate about Clean Architecture, performance optimization, wearable health integrations, and delivering reliable user experiences."
  ),
  resumeLink: "src/containers/greeting/resume.pdf", // Enabled download button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/smohammedshameem",
  linkedin: "https://www.linkedin.com/in/s-mohammed-shameem-b541a41b7/",
  gmail: "shameemmuhd1@gmail.com",
  // gitlab: "",
  facebook: "https://www.facebook.com/share/17iXhEsdKx/?mibextid=wwXIfr",
  whatsapp: "https://wa.me/917559975232",
  instagram: "https://www.instagram.com/_mohd__shameem_?igsh=MWk3ZG1raDNoMmZ0cg%3D%3D&utm_source=qr",
  // medium: "https://medium.com/",
  // stackoverflow: "https://stackoverflow.com/",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "MOBILE SOFTWARE ENGINEER · FLUTTER · IOS · ANDROID · BACKEND INTEGRATIONS",
  skills: [
    emoji("⚡ Build production-grade, high-performance apps with Swift, Kotlin, and Flutter"),
    emoji("⚡ Architect clean, scalable systems using MVVM, Clean Architecture, BLoC, Riverpod, Coroutines & Combine"),
    emoji("⚡ Real-time logistics, geofencing, Google Maps, background synchronization, and battery optimization"),
    emoji("⚡ Wearables & Healthcare integrations: Apple HealthKit, Android Health Connect, Apple Watch & BLE"),
    emoji("⚡ Secure payment gateways (Cashfree, Stripe) & regulatory compliance (GDPR, DPDP, PII encryption)"),
    emoji("⚡ Backend collaboration & API design using FastAPI, PostgreSQL, and Firebase ecosystem"),
    emoji("⚡ CI/CD automation with Fastlane & GitHub Actions, reducing release overhead by 30–40%"),
    emoji("⚡ App Store & Google Play release workflows, Crashlytics monitoring & maintaining ~99% crash-free sessions"),
    emoji("⚡ Leveraging AI-assisted engineering tools (Cursor AI, Claude Code) to accelerate velocity and code quality")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    { skillName: "Flutter", fontAwesomeClassname: "fab fa-flutter" },
    { skillName: "Dart", fontAwesomeClassname: "fas fa-code" },
    { skillName: "Swift/SwiftUI", fontAwesomeClassname: "fab fa-swift" },
    { skillName: "Kotlin", fontAwesomeClassname: "fas fa-code" },
    { skillName: "FastAPI", fontAwesomeClassname: "fab fa-python" },
    { skillName: "PostgreSQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Xcode", fontAwesomeClassname: "fas fa-laptop-code" },
    { skillName: "Android Studio", fontAwesomeClassname: "fas fa-laptop-code" },
    { skillName: "REST APIs", fontAwesomeClassname: "fas fa-link" },
    { skillName: "Firebase", fontAwesomeClassname: "fas fa-fire" },
    { skillName: "Fastlane", fontAwesomeClassname: "fas fa-rocket" },
    { skillName: "Git / GitHub", fontAwesomeClassname: "fab fa-github" },
    { skillName: "Postman", fontAwesomeClassname: "fas fa-vial" },
    { skillName: "Figma", fontAwesomeClassname: "fab fa-figma" }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Glocal University",
      logo: require("./assets/images/glocal_logo.svg").default,
      subHeader: "B.Tech in Computer Science",
      duration: "2018 – 2022",
      desc: "Graduated with a strong foundation in computer science, software design principles, and engineering fundamentals.",
      descBullets: []
    }
  ]
};

// Your top proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Cross-Platform Development (Flutter / Dart)",
      progressPercentage: "95%"
    },
    {
      Stack: "iOS Native Development (Swift / SwiftUI)",
      progressPercentage: "92%"
    },
    {
      Stack: "Android Native Development (Kotlin / Jetpack)",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend & Systems (FastAPI / PostgreSQL / Firebase)",
      progressPercentage: "85%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Senior Software Engineer",
      company: "QWY Software",
      companylogo: require("./assets/images/qwy_logo.svg").default,
      date: "April 2026 – Present",
      desc: "Leading mobile architecture, system reliability, technical decision-making, and cross-functional delivery across healthcare and logistics platforms.",
      descBullets: [
        "Owned architectural decisions and technical direction across multi-platform mobile systems, standardizing on Clean Architecture, BLoC, Riverpod, and Combine",
        "Drove production reliability initiatives, achieving 30–40% faster cold starts and maintaining ~99% crash-free sessions via Crashlytics monitoring",
        "Architected real-time logistics capabilities (Google Maps, geofencing, background synchronization) optimized for battery conservation and variable connectivity",
        "Mentored junior and mid-level developers, established code review standards, and led sprint planning and production post-mortems",
        "Led cross-functional collaboration across Product, Design, Backend, and QA to align technical roadmap and ensure reliable release delivery",
        "Pioneered AI-assisted engineering workflows (Cursor, Claude Code) to accelerate team throughput, code refactoring, and test coverage"
      ]
    },
    {
      role: "Software Engineer – Mobile",
      company: "QWY Software",
      companylogo: require("./assets/images/qwy_logo.svg").default,
      date: "October 2022 – April 2026",
      desc: "Independently delivering production features, integrating native platform capabilities, and shipping releases across iOS, Android, and Flutter.",
      descBullets: [
        "Independently implemented and shipped end-to-end features across iOS (Swift), Android (Kotlin), and Flutter apps serving 100,000+ active users",
        "Built and maintained complex native platform channels for Apple HealthKit, Android Health Connect, and background WorkManager synchronization",
        "Integrated secure payment gateways (Cashfree, Stripe), real-time Firebase databases (Firestore, RTDB), and FCM push notification services",
        "Diagnosed and resolved critical production issues, memory leaks, and edge-case state desynchronizations under tight release schedules",
        "Managed the full App Store Connect and Google Play Console release lifecycle, automating beta and production builds with Fastlane"
      ]
    },
    {
      role: "Software Engineer Trainee",
      company: "QWY Technologies",
      companylogo: require("./assets/images/qwy_logo.svg").default,
      date: "July 2022 – October 2022",
      desc: "Implemented core UI modules, resolved bugs, and learned mobile architecture and release workflows under senior engineering mentorship.",
      descBullets: [
        "Contributed to building and debugging mobile UI features in Swift, Kotlin, and Flutter under senior engineer guidance",
        "Investigated UI defects, resolved edge-case bugs, and assisted with REST API integration and response validation",
        "Gained hands-on experience in MVVM and Clean Architecture patterns, Git feature-branch workflows, and peer code reviews",
        "Assisted in preparing release candidates and learning submission workflows for the App Store and Google Play"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Key Products",
  subtitle: "FLAGSHIP APPLICATIONS & SYSTEMS I HAVE ARCHITECTED AND DELIVERED",
  projects: [
    {
      image: require("./assets/images/logoCarenexs.jpg"),
      projectName: "CareNexs",
      projectDesc: "Elderly remote care & digital health platform. Implemented platform channels syncing steps, heart rate, SpO2, HRV, and sleep from Apple Watch and Android Health Connect wearables to remote patient dashboards, alongside DPDP-compliant data architecture, emergency SOS escalation, and service marketplace.",
      footerLink: []
    },
    {
      image: require("./assets/images/logoQwqer.png"),
      projectName: "QWQER Customer App",
      projectDesc: "Hyperlocal delivery platform serving pickup & drop, point-to-point, and grocery delivery with 100,000+ installs. Features real-time order tracking, Google Maps route visualization, and secure UPI/wallet/card payments.",
      footerLink: []
    },
    {
      image: require("./assets/images/logoQwqer.png"),
      projectName: "QWQER Partner / Driver App",
      projectDesc: "Driver and delivery partner application with 100,000+ installs. Handles delivery acceptance, live location broadcasting, route navigation, photo proof-of-delivery, and Cashfree-powered earnings payouts, optimized for extended battery life and low connectivity.",
      footerLink: []
    },
    {
      image: require("./assets/images/logoYoway.png"),
      projectName: "Yoway",
      projectDesc: "Enterprise delivery management solution built on Clean Architecture in Flutter. Includes live dispatch tracking, geofencing zone management, and seamless driver operational workflows.",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// AI-Assisted Engineering Section

const aiEngineeringSection = {
  display: true,
  title: emoji("AI-Assisted Engineering 🤖"),
  subtitle:
    "HOW I LEVERAGE TOOLS LIKE CURSOR AND CLAUDE CODE IN PRODUCTION MOBILE & FULL-STACK WORKFLOWS",
  caseStudy: {
    project: "CareNexs Platform",
    title:
      "High-Frequency Wearable Telemetry Sync & Native Platform Channel Bridge",
    tools: ["Cursor", "Claude Code", "Xcode Instruments", "flutter_test", "Android Profiler"],
    problem:
      "CareNexs required continuous health telemetry (heart rate, SpO2, sleep, steps) to sync from Apple Watch (Apple HealthKit in Swift) and Wear OS (Android Health Connect in Kotlin) into a unified Flutter Riverpod reactive state pipeline. In low-connectivity or battery-saver environments, continuous raw events caused background execution timeouts, redundant API dispatches, and UI thread stutter.",
    workflow:
      "Fed native Android WorkManager configurations, iOS background task lifecycle rules, and existing Dart repository interfaces into Claude Code and Cursor context. Decomposed the task into three distinct phases: (1) native platform-channel event contract definitions, (2) memory-efficient background payload deduplication hashing, and (3) resilient local SQLite caching before batching to the FastAPI backend.",
    implementation:
      "Used Cursor to rapidly scaffold typed Kotlin platform channel handlers and Swift Combine publishers, generating boilerplate serialization models. Leveraged Claude Code to trace asynchronous race conditions in Riverpod state notifiers during rapid consecutive health sensor updates, drafting a debounce and stream-throttle layer.",
    verification:
      "Wrote unit and widget tests using mocktail and flutter_test to simulate intermittent platform channel responses. Executed manual physical device tests on both iPhone (Apple Watch sync) and Android (Health Connect sync) while profiling background threads and battery draw via Xcode Instruments and Android Profiler to verify zero excessive wake locks.",
    outcome:
      "Reduced background sync network payloads by ~35% and eliminated duplicate telemetry events while keeping the app responsive. While AI accelerated boilerplate translation, model serialization, and initial test fixtures, critical engineering judgment was essential for handling OS-level battery throttling, background kill recovery, and native permission edge cases."
  }
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Some Cool Wins, Hard-Earned Certifications, and Things I’m Proud Of!",

  achievementsCards: [
    {
      title: "Bright Minds – 1st Place",
      subtitle:
        "Awarded 1st Place in the Bright Minds Competition at QWY Software (Sep 2025).",
      image: require("./assets/images/qwy_logo.svg").default,
      footerLink: []
    },

    {
      title: "Technology Gem Award",
      subtitle:
        "Recognized at QWY Software with the Technology Gem Award for outstanding engineering performance and contributions (Jul 2023).",
      image: require("./assets/images/qwy_logo.svg").default,
      footerLink: [
        {
          name: "Award Details",
          url: "https://drive.google.com/file/d/1u8xeKVojDMzAQ9hYtgDeV8hlZ43SMMBf/view?usp=sharing"
        }
      ]
    },

    {
      title: "iOS Development Masterclass 2026",
      subtitle:
        "Completed iOS masterclass covering SwiftUI, SwiftData, and AI-driven iOS development techniques.",
      image: require("./assets/images/logoUdemy.svg").default,
      footerLink: [
        {
          name: "View Certificate",
          url: "https://www.udemy.com/certificate/UC-d68a12b9-5e8a-421c-b5a8-64cd5387c176/"
        }
      ]
    },

    {
      title: "Google Play Store Listing Certificate",
      subtitle:
        "Completed the Google Play Academy Store Listing Certification demonstrating Play Store optimization & publishing skills.",
      image: require("./assets/images/logo_google_academy.png"),
      footerLink: [
        {
          name: "View Certificate",
          url: "https://drive.google.com/file/d/11K-gfXpXMGuNTLaV9gcvFdYbNnXABTTw/view?usp=sharing"
        }
      ]
    },

    {
      title: "SOLID Principles Certification",
      subtitle:
        "Certified in SOLID Principles of Object-Oriented Design & Architecture, ensuring clean, scalable code in all projects.",
      image: require("./assets/images/logoUdemy.svg").default,
      footerLink: [
        {
          name: "View Certificate",
          url: "https://www.udemy.com/certificate/UC-073a96ff-dd08-4bfa-a9e7-5f55fab94bd4/"
        }
      ]
    },

    {
      title: "Flutter Masterclass Certification",
      subtitle:
        "Completed Flutter Masterclass covering Dart, APIs, Firebase, and advanced Flutter development.",
      image: require("./assets/images/logoUdemy.svg").default,
      footerLink: [
        {
          name: "View Certificate",
          url: "https://www.udemy.com/certificate/UC-1450910c-55d1-4c70-bacd-f11dd6d13f1e/"
        }
      ]
    },

    {
      title: "Intermediate iOS Development",
      subtitle:
        "Completed Intermediate iOS course focusing on advanced iPhone app development concepts and architectures.",
      image: require("./assets/images/logoUdemy.svg").default,
      footerLink: [
        {
          name: "View Certificate",
          url: "https://www.udemy.com/certificate/UC-5ffbc279-cd96-4b36-ae88-1d51bedd21ba/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-7559975232",
  email_address: "shameemmuhd1@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter",
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection,
  aiEngineeringSection
};
