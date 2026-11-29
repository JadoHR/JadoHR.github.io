/* ============================================================
   PORTFOLIO CONTENT — edit this file to update the site.
   Adding gallery photos: drop images into /gallery/<folder>/
   and list the file names in GALLERY[...].photos below.
   ============================================================ */

const LINKS = {
  email: "jeandedieuhab12@gmail.com",
  whatsapp: "https://wa.me/6282223233959",
  github: "https://github.com/JadoHR?tab=repositories",
  linkedin: "https://www.linkedin.com/in/jean-de-dieu-habumuremyi-b2647826a/",
  capm: "https://www.credly.com/badges/a4fe5cb1-a3bf-4c6f-9433-8ceea6841886/linked_in_profile"
};

const EXPERIENCE = [
  {
    role: "Research Intern (IIPP)",
    org: "Da-Yeh University · D Infinity Studio, Taiwan",
    when: "2 Nov 2026 – 30 Jan 2027",
    live: true,
    tag: "Agri-AI · AOI",
    points: [
      "Taiwan International Internship Pilot Program (IIPP), funded by NSTC, under PI Prof. Yuh-Wen Chen.",
      "Building a YOLO11 instance-segmentation dataset for grain-by-grain rice quality inspection with an industry partner rice mill.",
      "Python/OpenCV tools for chalkiness measurement, automated Excel QC reports, and COCO / YOLO-seg exports for Jetson edge deployment."
    ]
  },
  {
    role: "Engineering Design Team Member",
    org: "Gatotkaca Unisi EV Research Team, UII",
    when: "Jun 2025 – Present",
    live: true,
    tag: "Electric Vehicle",
    points: [
      "Design, system modelling and integration of 30+ components for an energy-efficient EV prototype.",
      "Worked across mechanical, electrical and programming teams through multiple design iterations."
    ]
  },
  {
    role: "Laboratory Trainee",
    org: "Integrated Manufacturing System Laboratory (SIMAN), UII",
    when: "May 2024 – Jan 2025",
    tag: "PPIC · Manufacturing",
    points: [
      "Completed and passed all required laboratory trainings in Production Planning & Inventory Control (PPIC) and integrated manufacturing systems.",
      "Contributed to 10+ PPIC projects — forecasting, scheduling, inventory and manufacturing optimisation — and 3+ collaborative lab and research projects.",
      "Organising committee of SIMAN Talks 2024 — Product Development: Process & Model."
    ]
  },
  {
    role: "Freelance BI & Data Analyst",
    org: "Independent · LinkedIn / Upwork",
    when: "May 2023 – Present",
    live: true,
    tag: "Analytics",
    points: [
      "30+ interactive dashboards in Power BI, Tableau and Google Data Studio.",
      "End-to-end workflows: cleaning, transformation, forecasting and KPI monitoring for multiple clients."
    ]
  }
];

const PROJECTS = [
  {
    title: "Grain-by-Grain Rice Quality Inspection",
    kind: "Live research · Da-Yeh University",
    stack: ["YOLO11-seg", "Roboflow", "OpenCV", "Python", "Excel"],
    text: "Instance segmentation of every rice kernel under front and back lighting, then rule-based grading of damaged, heat-damaged, broken, chalky and odd-shaped grains — with reports that recalculate in Excel with zero errors.",
    feature: true
  },
  {
    title: "E-Commerce Supply Chain Carbon Emissions",
    kind: "Co-authored paper · 9th ICIMECE 2026",
    stack: ["Machine Learning", "Secondary Data", "Prediction"],
    text: "“Analysis and Prediction of E-Commerce Supply Chain Carbon Emissions Using Secondary Data-Based Machine Learning Algorithms” — presented at ICIMECE 2026, Universitas Sebelas Maret, Surakarta.",
    feature: true
  },
  {
    title: "Warehouse Location Optimization",
    kind: "Research project · 2026",
    stack: ["Python", "K-Means", "Haversine", "Geospatial"],
    text: "Logistics model that clusters demand points and uses great-circle distance to place warehouses, benchmarked on performance metrics."
  },
  {
    title: "Production Scheduling Optimization",
    kind: "Research project · 2026",
    stack: ["SPT", "WSPT", "EDD", "Johnson’s Rule"],
    text: "Benchmarked four classical scheduling rules on batik, garment and furniture case studies across makespan, lateness and flow time."
  },
  {
    title: "Customer E-Commerce Segmentation",
    kind: "Research project · 2026",
    stack: ["RFM", "K-Means", "Hierarchical", "PCA"],
    text: "Segmented e-commerce customers with RFM analysis and clustering to derive actionable marketing strategies."
  }
];

/* Certificates: file = name inside assets/certs/files, thumb = name inside assets/certs/thumbs */
const CERTS = [
  // ---- Awards
  { cat: "Awards", title: "1st Winner — IDEA Champion 2.0", org: "National Innovation & Solution Challenges · UII", date: "28 Nov 2025", thumb: "jean-de-dieu-habumuremyi-idea-champion-2-0.jpg", file: "jean-de-dieu-habumuremyi-idea-champion-2-0.pdf", star: true, badge: "🥇 1st Place" },
  { cat: "Professional", title: "CAPM® — Certified Associate in Project Management", org: "Project Management Institute (PMI)", date: "May 2026 – May 2029", thumb: "pmi-capm.jpg", file: "pmi-capm.pdf", star: true, badge: "✔ PMI Certified" },
  { cat: "Awards", title: "3rd Place — 12th International Business Plan Competition (IBPC)", org: "SolBridge International School of Business · Woosong University, Korea", date: "17 Jan 2025", thumb: "woosong-university-certificate.jpg", file: "woosong-university-certificate.pdf", star: true, badge: "🥉 3rd Place" },
  { cat: "Awards", title: "Finalist — IDEA Champion 2.0", org: "Universitas Islam Indonesia", date: "28 Nov 2025", thumb: "jean-de-dieu-habumuremyi-2-1.jpg", file: "jean-de-dieu-habumuremyi-2-1.pdf" },
  // ---- Research
  { cat: "Research", title: "Paper Presenter & Co-author — 9th ICIMECE", org: "Universitas Sebelas Maret, Surakarta", date: "29 Sep 2026", thumb: "certificate-of-the-icimece-2026.jpg", file: "certificate-of-the-icimece-2026.pdf", star: true, badge: "📄 Co-author" },
  { cat: "Research", title: "Committee — SIMAN Talks 2024", org: "Integrated Manufacturing System Lab, UII", date: "4 Jan 2025", thumb: "certificate-siman.jpg", file: "certificate-siman.jpg" },
  // ---- Professional
  { cat: "Professional", title: "Introduction to the Patent Cooperation Treaty", org: "WIPO Academy", date: "15 May 2025", thumb: "pct101e25.jpg", file: "pct101e25.pdf" },
  { cat: "Professional", title: "Design for Patentability Workshop (TRIZ)", org: "Growth Hub UII × INTRIZ × MyTRIZ", date: "1–2 Dec 2023", thumb: "93-sertifikat-dfp-jean-de-dieu-habumuremyi.jpg", file: "93-sertifikat-dfp-jean-de-dieu-habumuremyi.pdf" },
  { cat: "Professional", title: "Data Analytics Essentials (Badge)", org: "IBM · Coursera", date: "Mar 2024", thumb: "data-analytics-essentials-badge20240307-34-5c4le1.jpg", file: "data-analytics-essentials-badge20240307-34-5c4le1.pdf" },
  // ---- Courses
  { cat: "Courses", title: "Creating an Investment-Ready Agribusiness — Grade 100/100", org: "Agribusiness e-Academy · GIZ × atingi", date: "29 May 2026", thumb: "agri-investment-ready.jpg", file: "agri-investment-ready.pdf" },
  { cat: "Courses", title: "Climate Smart Agribusiness: Adaptation — Grade 94/100", org: "Agribusiness e-Academy · GIZ × atingi", date: "29 May 2026", thumb: "agri-climate-smart.jpg", file: "agri-climate-smart.pdf" },
  { cat: "Courses", title: "Business Model Canvas for Agribusinesses — Grade 95.83/100", org: "Agribusiness e-Academy · GIZ × atingi", date: "28 May 2026", thumb: "agri-business-model-canvas.jpg", file: "agri-business-model-canvas.pdf" },
  { cat: "Courses", title: "Data Analysis & Visualization Foundations (Specialization)", org: "IBM · Coursera", date: "Jul 2024", thumb: "coursera-r4p4ah7z94cr-dt.jpg", file: "coursera-r4p4ah7z94cr-dt.pdf" },
  { cat: "Courses", title: "Exploratory Data Analysis for Machine Learning", org: "IBM · Coursera", date: "Nov 2024", thumb: "coursera-gkf6fosyk5z5.jpg", file: "coursera-gkf6fosyk5z5.pdf" },
  { cat: "Courses", title: "Assessment for Data Analysis & Visualization", org: "IBM · Coursera", date: "Jul 2024", thumb: "coursera-jhyaf8m5tur4.jpg", file: "coursera-jhyaf8m5tur4.pdf" },
  { cat: "Courses", title: "Data Visualization & Dashboards with Excel and Cognos", org: "IBM · Coursera", date: "Jun 2024", thumb: "coursera-cqjzz2e2tu3c.jpg", file: "coursera-cqjzz2e2tu3c.pdf" },
  { cat: "Courses", title: "Excel Basics for Data Analysis", org: "IBM · Coursera", date: "Apr 2024", thumb: "coursera-su3tgssuwlm5.jpg", file: "coursera-su3tgssuwlm5.pdf" },
  { cat: "Courses", title: "Introduction to Data Analytics", org: "IBM · Coursera", date: "Feb 2024", thumb: "coursera-e984n9u5pafa.jpg", file: "coursera-e984n9u5pafa.pdf" },
  { cat: "Courses", title: "Mechanical Engineering Design & Manufacturing with Fusion 360", org: "Autodesk · Coursera", date: "Jan 2024", thumb: "coursera-4aw5ampbp6rf.jpg", file: "coursera-4aw5ampbp6rf.pdf" },
  { cat: "Courses", title: "Foundations of User Experience (UX) Design", org: "Google · Coursera", date: "May 2024", thumb: "coursera-j8rkvzplhymn.jpg", file: "coursera-j8rkvzplhymn.pdf" },
  { cat: "Courses", title: "Programming for Everybody (Python)", org: "University of Michigan · Coursera", date: "Nov 2023", thumb: "coursera-ar8wpq5wen55.jpg", file: "coursera-ar8wpq5wen55.pdf" },
  { cat: "Courses", title: "UX Design: From Concept to Prototype", org: "University of Michigan · Coursera", date: "Nov 2023", thumb: "coursera-bx46dv4wgl8a.jpg", file: "coursera-bx46dv4wgl8a.pdf" },
  { cat: "Courses", title: "Removing Barriers to Change", org: "Wharton, University of Pennsylvania · Coursera", date: "Oct 2023", thumb: "coursera-35elk93xkg4s-rbtc.jpg", file: "coursera-35elk93xkg4s-rbtc.pdf" },
  // ---- Seminars & workshops
  { cat: "Seminars", title: "AI and its Application in Agriculture — Lecture Series", org: "Davao del Sur State College × UII", date: "7 Jun 2024", thumb: "jean-de-dieu-habumuremyi-ai-in-agriculture.jpg", file: "jean-de-dieu-habumuremyi-ai-in-agriculture.pdf" },
  { cat: "Seminars", title: "Transforming Education Through AI — Lecture Series", org: "Universitas Islam Indonesia", date: "30 Nov 2023", thumb: "cert-2023-nov.jpg", file: "cert-2023-nov.pdf" },
  { cat: "Seminars", title: "NUNI Seminar #9 — Impact of AI on Learning Productivity", org: "NUNI International Seminar Series", date: "9 May 2025", thumb: "certificate-nuni-seminar-series-9-jean-de-dieu-habumuremyi.jpg", file: "certificate-nuni-seminar-series-9-jean-de-dieu-habumuremyi.pdf" },
  { cat: "Seminars", title: "NUNI Seminar #9 — Complex Networks: Topological Analysis", org: "NUNI International Seminar Series", date: "5 May 2025", thumb: "cert-2025-jun.jpg", file: "cert-2025-jun.png" },
  { cat: "Seminars", title: "IDEA Champion 2.0 Mentoring — Turning Ideas into Impact", org: "Universitas Islam Indonesia", date: "23 Nov 2025", thumb: "jean-de-dieu-habumuremyi-4.jpg", file: "jean-de-dieu-habumuremyi-4.pdf" },
  { cat: "Seminars", title: "Digital Literacy & Cybersecurity Workshop", org: "Culture and Learning Center, UII", date: "4 Feb 2026", thumb: "jean-de-dieu-habumyuremyi-digital.jpg", file: "jean-de-dieu-habumyuremyi-digital.pdf" },
  { cat: "Seminars", title: "Kumamoto University & Study in Japan Info Session", org: "Kumamoto University · UII", date: "2 Dec 2025", thumb: "uii-jean-de-dieu.jpg", file: "uii-jean-de-dieu.pdf" },
  { cat: "Seminars", title: "International Library User Training", org: "Directorate of Library, UII", date: "1 Nov 2025", thumb: "certificate-jean-de-dieu-habumuremyi.jpg", file: "certificate-jean-de-dieu-habumuremyi.pdf" }
];

/* Gallery albums — add photo file names (inside gallery/<folder>/) to "photos".
   The first photo is the album cover. */
const GALLERY = [
  {
    folder: "dayeh-lab", title: "Da-Yeh University Lab", tag: "IIPP Internship",
    when: "Nov 2026 – Jan 2027", where: "D Infinity Studio · Changhua, Taiwan",
    note: "Research internship on YOLO-based AOI for grain-by-grain rice inspection, under PI Prof. Yuh-Wen Chen.",
    photos: ["dayeh-lab-05.jpg", "dayeh-lab-01.jpg", "dayeh-lab-03.jpg", "dayeh-lab-02.jpg", "dayeh-lab-06.jpg"]
  },
  {
    folder: "icimece-2026", title: "ICIMECE 2026", tag: "Co-authored paper",
    when: "29 Sep 2026", where: "Universitas Sebelas Maret · Surakarta, Indonesia",
    note: "9th International Conference on Industrial, Mechanical, Electrical & Chemical Engineering — presented our paper on predicting e-commerce supply-chain carbon emissions with machine learning.",
    photos: ["icimece-2026-05.jpg", "icimece-2026-03.jpg", "icimece-2026-01.jpg", "icimece-2026-02.jpg", "icimece-2026-04.jpg", "icimece-2026-08.jpg"]
  },
  {
    folder: "kkn-2026", title: "Community Service (KKN)", tag: "Community",
    when: "12 Aug – 12 Sep 2026", where: "Pondok Suruh, Bimomartani · Yogyakarta",
    note: "UII student community service programme (Kuliah Kerja Nyata).",
    photos: ["kkn-2026-02.jpg", "kkn-2026-01.jpg", "kkn-2026-06.jpg", "kkn-2026-04.jpg"]
  },
  {
    folder: "idea-champion", title: "IDEA Champion 2.0", tag: "🥇 1st Winner",
    when: "28 Nov 2025", where: "Universitas Islam Indonesia · Yogyakarta",
    note: "National Innovation & Solution Challenges — pitched our solution and took first place.",
    photos: ["idea-champion-08.jpg", "idea-champion-05.jpg", "idea-champion-02.jpg", "idea-champion-01.jpg", "idea-champion-07.jpg", "idea-champion-04.jpg"]
  },
  {
    folder: "ibpc-2025", title: "IBPC — SolBridge, Woosong University", tag: "🥉 3rd Place",
    when: "Sep 2024 – 17 Jan 2025", where: "SolBridge International School of Business · Daejeon, South Korea",
    note: "12th International Business Plan Competition. Nine universities from nine countries built internationalisation strategies for Briolf Group entering the Korean chemical market. Team Jakal Consulting Group (UII) placed 3rd after the qualifying round and the on-site final.",
    link: "https://www.solbridge.ac.kr/story/board/read.jsp?id=8275&code=solbridge0801",
    photos: ["ibpc-2025-05.jpg", "ibpc-2025-04.jpg", "ibpc-2025-06.jpg", "ibpc-2025-03.jpg", "ibpc-2025-01.jpg"]
  },
  {
    folder: "siman-lab", title: "SIMAN Lab", tag: "Lab Trainee",
    when: "May 2024 – Jan 2025", where: "Integrated Manufacturing System Laboratory, UII",
    note: "Laboratory trainee — completed all required PPIC and manufacturing-systems trainings, and served on the organising committee of SIMAN Talks 2024.",
    photos: ["siman-lab-02.jpg", "siman-lab-04.jpg", "siman-lab-03.jpg", "siman-lab-14.jpg", "siman-lab-15.jpg", "siman-lab-01.jpg", "siman-lab-09.jpg", "siman-lab-13.jpg", "siman-lab-05.jpg"]
  }
];
