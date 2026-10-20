import { IProject } from '@/types';

export const GENERAL_INFO = {
    name: 'S Mohammed Shameem',
    title: 'Senior Software Engineer — Mobile, Web & APIs',
    email: 'shameemmuhd1@gmail.com',
    phone: '+91-7559975232',
    location: 'Trivandrum, India',

    emailSubject: "Let's collaborate on a software project",
    emailBody: 'Hi Shameem, I am reaching out to you regarding...',

    oldPortfolio: 'https://smohammedshameem.github.io/portfolio',
    resumeUrl: '/resume.pdf',
    github: 'https://github.com/smohammedshameem',
    linkedin: 'https://www.linkedin.com/in/s-mohammed-shameem-b541a41b7/',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/smohammedshameem' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/s-mohammed-shameem-b541a41b7/' },
    { name: 'whatsapp', url: 'https://wa.me/917559975232' },
    { name: 'instagram', url: 'https://www.instagram.com/_mohd__shameem_?igsh=MWk3ZG1raDNoMmZ0cg%3D%3D&utm_source=qr' },
    { name: 'facebook', url: 'https://www.facebook.com/share/17iXhEsdKx/?mibextid=wwXIfr' },
    { name: 'Old Version', url: GENERAL_INFO.oldPortfolio },
];

export const MY_STACK = {
    mobile: [
        { name: 'Flutter', icon: '/logo/flutter.svg' },
        { name: 'Dart', icon: '/logo/dart.svg' },
        { name: 'Swift', icon: '/logo/swift.svg' },
        { name: 'SwiftUI', icon: '/logo/apple.svg' },
        { name: 'Kotlin', icon: '/logo/kotlin.svg' },
        { name: 'Jetpack Compose', icon: '/logo/android.svg' },
    ],
    'backend & cloud': [
        { name: 'FastAPI', icon: '/logo/fastapi.svg' },
        { name: 'Python', icon: '/logo/python.svg' },
        { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
        { name: 'Redis', icon: '/logo/redis.svg' },
        { name: 'Firebase', icon: '/logo/firebase.svg' },
        { name: 'Docker', icon: '/logo/docker.svg' },
        { name: 'SQLite', icon: '/logo/sqlite.svg' },
    ],
    'web frontend': [
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
    ],
    'ai & dev tools': [
        { name: 'Cursor AI', icon: '/logo/cursor.svg' },
        { name: 'Claude Code', icon: '/logo/claude.svg' },
        { name: 'Groq / LLMs', icon: '/logo/groq.svg' },
        { name: 'Xcode', icon: '/logo/xcode.svg' },
        { name: 'Android Studio', icon: '/logo/androidstudio.svg' },
        { name: 'Postman', icon: '/logo/postman.svg' },
        { name: 'Git', icon: '/logo/git.png' },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Carenexs',
        slug: 'carenexs',
        year: 2026,
        description: `
        Carenexs is a digital healthcare and remote elderly-care platform connecting members, family guardians, care providers and operations teams. I designed the system end to end across five codebases: a Flutter mobile app for members and guardians, an async FastAPI core backend, an LLM-powered assistant service, and two Next.js 15 web consoles for care operations and service providers.<br/><br/>

        Key Systems:
        <ul>
            <li>⌚ Wearable Health Telemetry: Native background bridges, built with Swift/Combine for Apple Watch and HealthKit and with Kotlin Coroutines/Flow for Wear OS and Health Connect, continuously sync steps, heart rate, SpO2, HRV and sleep stages into a TimescaleDB time-series store.</li>
            <li>🤖 Care Assistant: An LLM service on Groq with structured prompt templates, multi-turn context and graceful fallback, answering health questions in Malayalam and English.</li>
            <li>⚙️ Event-Driven Backend: Async SQLAlchemy 2.0 and Alembic, with Celery, Redis and RabbitMQ driving scheduled WhatsApp care check-ins (2Factor/WATI), health report generation (WeasyPrint) and vitals ingestion.</li>
            <li>💳 Marketplace Payments: Cashfree checkout with soft-hold reservations, automated batch payouts to providers, cash-collection reconciliation and a double-entry ledger for auditable settlement.</li>
            <li>🚨 Emergency SOS: Full-screen Android emergency alerts, acknowledgement back to the member, tiered escalation to guardian circles, and secure capture of camera and audio evidence via presigned S3 uploads.</li>
            <li>💻 Operations & Provider Consoles: A Care Hub console with Leaflet-based geo-fencing for hub-and-spoke service zones, and a Provider Portal with Firebase web push and full booking lifecycle management.</li>
            <li>🔒 Privacy & Compliance: DPDP/GDPR-aligned data handling, including automated data-subject export and erasure, field-level encryption of personal data at rest, PII-safe caching, audit trails and minimised retention of SOS location data.</li>
        </ul><br/>

        Engineering Practices:
        <ul>
            <li>Integrated AI-assisted tooling (Cursor, Claude Code) into the development workflow to accelerate platform-channel scaffolding, model generation, refactoring and diagnosis of async state issues in Riverpod.</li>
            <li>Maintain 160+ unit and widget tests (flutter_test, mocktail), including simulated sensor input and failure scenarios.</li>
        </ul>
        `,
        role: `
        Lead Engineer — Mobile, Backend & Web<br/>
        Own architecture and delivery across every surface of the platform:
        <ul>
            <li>✅ Mobile: Primary author of the Flutter app, covering Riverpod, GoRouter, native Swift/Kotlin plugins, WorkManager background sync and Fastlane release pipelines.</li>
            <li>✅ Backend: Designed and built the core domains: WhatsApp care check-ins, marketplace payouts, DPDP compliance and health time-series storage.</li>
            <li>✅ AI: Built the Groq-based Care Assistant service, including its prompt and fallback design.</li>
            <li>✅ Web: Bootstrapped the Provider Portal and built the Care Hub settlement and quality-control panels.</li>
        </ul>
        `,
        techStack: [
            'Flutter',
            'Swift',
            'Kotlin',
            'FastAPI',
            'Python',
            'Next.js 15',
            'React 19',
            'Groq / LLMs',
            'PostgreSQL',
            'TimescaleDB',
            'Redis & Celery',
            'Docker',
            'Cashfree',
            'Riverpod',
        ],
    },
    {
        title: 'QWQER Customer App',
        slug: 'qwqer-customer-app',
        year: 2024,
        description: `
        A hyperlocal on-demand delivery app covering pickup and drop, point-to-point courier and grocery delivery across multiple cities, with 100,000+ installs on Google Play.<br/><br/>

        Key Features:
        <ul>
            <li>📍 Live Order Tracking: Google Maps SDK with dynamic route polylines and real-time courier position updates.</li>
            <li>💳 Payments: Cashfree checkout supporting UPI intent, cards and wallets.</li>
            <li>⚡ Performance & Stability: Cut cold-start time by 30–40% and sustained a ~99% crash-free session rate.</li>
            <li>🔔 Real-Time Updates: Order status delivered through Firebase Cloud Messaging and Firestore sync.</li>
        </ul><br/>

        Technical Highlights:
        <ul>
            <li>Native Android (Kotlin) and iOS (Swift) clients structured with Clean Architecture and MVVM.</li>
            <li>Reduced map rendering memory overhead during long tracking sessions.</li>
            <li>Automated release builds and store deployment with Fastlane and GitHub Actions.</li>
        </ul>
        `,
        role: `
        Mobile Software Engineer — Native Android & iOS<br/>
        Built and shipped core customer-facing features on both platforms:
        <ul>
            <li>✅ Implemented the MVVM and repository layers and reactive data flow across Android and iOS.</li>
            <li>✅ Delivered the Cashfree payment flow end to end, including webhook verification.</li>
            <li>✅ Built live courier tracking, geofence triggers and Maps-based routing.</li>
            <li>✅ Ran Play Store and App Store releases through automated Fastlane pipelines.</li>
        </ul>
        `,
        techStack: [
            'Kotlin',
            'Swift',
            'Android',
            'iOS',
            'Google Maps SDK',
            'Cashfree',
            'Firebase',
            'MVVM',
            'Fastlane',
        ],
    },
    {
        title: 'QWQER Partner App',
        slug: 'qwqer-partner-app',
        year: 2024,
        description: `
        The operational app for QWQER delivery partners, with 100,000+ installs. It handles order dispatch, live route guidance, photo proof of delivery and on-demand earnings payouts.<br/><br/>

        Key Features:
        <ul>
            <li>🔋 Battery-Efficient Location Tracking: Background location broadcast with adaptive update intervals, built to last through 10+ hour shifts.</li>
            <li>📡 Offline Resilience: A local queue that buffers delivery updates and proof uploads in low-connectivity areas and syncs them once the network returns.</li>
            <li>💰 Instant Payouts: Cashfree payouts let partners withdraw earnings on demand, with a detailed earnings breakdown.</li>
            <li>📸 Proof of Delivery: In-app capture with on-device compression and upload verification.</li>
        </ul><br/>

        Technical Highlights:
        <ul>
            <li>Reliable background execution using Android WorkManager and iOS background tasks.</li>
            <li>Profiled and reduced wake-lock usage, CPU load and memory with Android Profiler and Xcode Instruments.</li>
            <li>Crashlytics-driven monitoring to catch and resolve device-specific crashes across a wide range of Android hardware.</li>
        </ul>
        `,
        role: `
        Mobile Software Engineer<br/>
        Responsible for the partner-side mobile experience:
        <ul>
            <li>✅ Built the background location engine for long shifts and unreliable networks.</li>
            <li>✅ Integrated the Cashfree payout flow and the earnings wallet.</li>
            <li>✅ Designed the shift lifecycle and order-acceptance state machine, and built the proof-of-delivery flow.</li>
            <li>✅ Monitored production health and resolved edge-case crashes through Crashlytics.</li>
        </ul>
        `,
        techStack: [
            'Kotlin',
            'Swift',
            'CoreLocation',
            'Google Maps SDK',
            'WorkManager',
            'Cashfree Payouts',
            'Firebase',
            'Crashlytics',
        ],
    },
    {
        title: 'YOWAY',
        slug: 'yoway',
        year: 2024,
        description: `
        A Flutter logistics and delivery management app for real-time fleet coordination, dispatch tracking and geofence-driven zone operations.<br/><br/>

        Key Features:
        <ul>
            <li>🗺️ Live Dispatch Tracking: Real-time vehicle positions and route visualisation on Google Maps.</li>
            <li>📍 Geofenced Operations: Automatic check-ins and task status changes triggered on zone entry and exit.</li>
            <li>⚡ Clean Architecture & BLoC: Separated domain, data and presentation layers for modularity and testability.</li>
            <li>🔄 Offline Support: Local state caching keeps driver workflows running through connectivity drops.</li>
        </ul><br/>

        Technical Highlights:
        <ul>
            <li>Clean Architecture with BLoC state management throughout.</li>
            <li>A library of reusable widgets and explicit state machines for the delivery workflow.</li>
            <li>Core business logic covered by unit and integration tests (flutter_test, mocktail).</li>
        </ul>
        `,
        role: `
        Mobile Software Engineer<br/>
        Designed and built the mobile client:
        <ul>
            <li>✅ Defined the app architecture using Clean Architecture and BLoC.</li>
            <li>✅ Implemented geofence detection, Google Maps integration and live state updates.</li>
            <li>✅ Worked with the backend team on REST API contracts and response caching.</li>
            <li>✅ Wrote the unit and integration test suite.</li>
        </ul>
        `,
        techStack: [
            'Flutter',
            'Dart',
            'BLoC',
            'Clean Architecture',
            'Google Maps SDK',
            'Geofencing',
            'REST APIs',
        ],
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Senior Software Engineer',
        company: 'QWY Software',
        duration: 'April 2026 – Present',
        description:
            'Lead engineer for the Carenexs healthcare platform and the company’s logistics products, responsible for system architecture, production reliability and cross-platform delivery.',
        bullets: [
            'Lead the architecture of Carenexs across five codebases: a Flutter app, an async FastAPI backend, a Groq LLM service and two Next.js 15 web consoles.',
            'Designed the Celery and Redis task pipelines behind automated WhatsApp check-ins, health report generation and time-series biometric ingestion.',
            'Own the payments and compliance surface: Cashfree checkout and batch payouts, plus DPDP/GDPR controls including field-level encryption of personal data.',
            'Brought AI-assisted development (Cursor, Claude Code) into day-to-day engineering for scaffolding, refactoring and expanding test coverage.',
            'Accountable for production reliability, release quality and incident resolution across mobile and backend services.',
        ],
    },
    {
        title: 'Software Engineer – Mobile',
        company: 'QWY Software',
        duration: 'October 2022 – April 2026',
        description:
            'Shipped and maintained production apps across iOS, Android and Flutter, owning features from technical design through store release.',
        bullets: [
            'Delivered features across Swift, Kotlin and Flutter apps with 100,000+ installs in hyperlocal logistics and healthcare.',
            'Cut cold-start time by 30–40% and sustained a ~99% crash-free session rate on the QWQER customer app.',
            'Started the Carenexs platform in 2025, designing the Flutter app and core backend, including native HealthKit and Health Connect bridges with background sync.',
            'Built real-time logistics features: Google Maps SDK, geofencing, route navigation and battery-efficient location tracking.',
            'Integrated Cashfree payments and Firebase (Firestore, Realtime Database, FCM), and automated store releases with Fastlane.',
        ],
    },
    {
        title: 'Software Engineer Trainee',
        company: 'QWY Software',
        duration: 'July 2022 – October 2022',
        description:
            'Started on production mobile codebases, delivering UI features and fixes across Swift, Kotlin and Flutter.',
        bullets: [
            'Built and debugged UI modules across Swift, Kotlin and Flutter apps.',
            'Integrated REST APIs with response caching following Clean Architecture and MVVM, and took part in code reviews.',
            'Prepared release builds and supported App Store and Google Play submissions.',
        ],
    },
];

export const EDUCATION = [
    {
        degree: 'B.Tech in Computer Science',
        institution: 'Glocal University',
        year: '2018 – 2022',
    },
];

export const AWARDS_AND_CERTIFICATIONS = [
    {
        title: '1st Place — Bright Minds Competition',
        issuer: 'QWY Software',
        date: 'Sep 2025',
    },
    {
        title: 'Technology Gem Award',
        issuer: 'QWY Software',
        date: 'Jul 2023',
    },
    {
        title: 'Google Play Store Listing Certificate',
        issuer: 'Google Play Academy',
        date: '2023',
    },
    {
        title: 'SOLID Principles of Object-Oriented Design & Architecture',
        issuer: 'Udemy',
        date: '2023',
    },
    {
        title: 'Flutter Masterclass — Dart, APIs, Firebase & More',
        issuer: 'Udemy',
        date: '2023',
    },
    {
        title: 'iOS Development Masterclass — SwiftUI, SwiftData & AI',
        issuer: 'Udemy',
        date: '2024',
    },
    {
        title: 'Intermediate iOS — Complex and Advanced iPhone Apps',
        issuer: 'Udemy',
        date: '2024',
    },
];