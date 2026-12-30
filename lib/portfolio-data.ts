export const focusAreas = [
  "Computer Vision",
  "NLP and LLMs",
  "Deep Learning",
  "Healthcare AI",
  "Forecasting",
  "Cybersecurity",
];

export type Publication = {
  title: string;
  venue: string;
  publisher?: string;
  year: string;
  type: "Journal" | "Conference" | "Book Chapter" | "Dataset";
  status: "Published" | "Accepted";
  tags: string[];
  doi?: string;
};

export const publications: Publication[] = [
  {
    title:
      "An interpretable deep learning approach for breast cancer classification and tumor localization from histopathological images",
    venue: "Results in Engineering",
    publisher: "Elsevier (Q1)",
    year: "2026",
    type: "Journal",
    status: "Published",
    tags: ["Medical Imaging", "Deep Learning", "Explainable AI", "Computer Vision"],
    doi: "10.1016/j.rineng.2026.112107",
  },
  {
    title:
      "A Hybrid Deep Learning Framework for Real-Time Traffic Risk Prediction and Safety Enforcement",
    venue: "IEEE QPAIN 2026",
    publisher: "Chattogram, Bangladesh",
    year: "2026",
    type: "Conference",
    status: "Published",
    tags: ["Deep Learning", "Traffic AI", "Risk Prediction"],
    doi: "10.1109/QPAIN69676.2026.11546619",
  },
  {
    title:
      "Domain-Specific NLP for Personalized Radiation Treatment Pathways with LLM Fine-Tuning",
    venue: "IEEE WIECON-ECE 2025",
    publisher: "Cox's Bazar, Bangladesh",
    year: "2025",
    type: "Conference",
    status: "Published",
    tags: ["Healthcare AI", "NLP", "LLMs"],
    doi: "10.1109/WIECON-ECE69386.2025.11526388",
  },
  {
    title:
      "Securing the Future: Enhancing Cybersecurity and Resilience in Digital and Software Supply Chains",
    venue: 'Chapter in "AI-Driven Cybersecurity Systems, Applications, and Resilient Infrastructure"',
    publisher: "IGI Global",
    year: "2026",
    type: "Book Chapter",
    status: "Published",
    tags: ["Cybersecurity", "Supply Chain", "Applied AI"],
    doi: "10.4018/979-8-2600-1608-4.ch008",
  },
  {
    title:
      "Curated Skin Disease Dataset for Ringworm, Scabies, and Normal Human Skin Classification",
    venue: "figshare",
    year: "2026",
    type: "Dataset",
    status: "Published",
    tags: ["Healthcare AI", "Skin Disease", "Classification"],
    doi: "10.6084/m9.figshare.33084632",
  },
  {
    title:
      "Prediction and Candidate Prioritization for Kidney Transplant Allocation Using Machine Learning",
    venue: "ICEFronT 2026",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Healthcare AI", "Machine Learning", "Kidney Transplant"],
  },
  {
    title:
      "Industry 5.0-Driven Deep Learning Framework for Long-Term Global CO₂ Emission Forecasting",
    venue: "ECCT 2026",
    publisher: "ACSR (Springer Nature)",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Deep Learning", "Forecasting", "Sustainability"],
  },
  {
    title:
      "End-to-End Deep Learning Framework for Kidney MRI Segmentation and Explainable CKD Detection Using Transfer Learning",
    venue: "ECCT 2026",
    publisher: "ACSR (Springer Nature)",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Medical Imaging", "Transfer Learning", "Explainable AI"],
  },
  {
    title:
      "Few-Shot Multimodal Instruction Tuning for Vision-Language Models",
    venue: "ECCT 2026",
    publisher: "Taylor & Francis",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Multimodal AI", "LLMs", "Vision-Language"],
  },
  {
    title:
      "Biomedical LLM Hallucination Detection via Classifier-Conditioned Factuality Classification",
    venue: "ECCT 2026",
    publisher: "Taylor & Francis",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Healthcare AI", "LLMs", "Trustworthy AI"],
  },
  {
    title:
      "From Laboratory to Field: Improving Rice Disease Diagnosis with Attention-Consistent Vision Transformers",
    venue: "13th ICIEV 2026",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Computer Vision", "Vision Transformers", "Rice Disease"],
  },
  {
    title:
      "Beyond Object Size: A Controlled Study of Shape Representation Learnability in Instance Segmentation",
    venue: "13th ICIEV 2026",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Computer Vision", "Instance Segmentation"],
  },
  {
    title:
      "Interpretable XGBoost-Based Approach for Early PCOS Diagnosis with Repeated Stratified Cross-Validation and SHAP Explainability",
    venue: "IEEE STI 2026",
    publisher: "Dhaka, Bangladesh",
    year: "2026",
    type: "Conference",
    status: "Accepted",
    tags: ["Healthcare AI", "Explainable AI", "XGBoost"],
  },
];

export type Project = {
  title: string;
  slug: string;
  /** Leave out when there is no screenshot; ProjectImage shows a placeholder. */
  img?: string;
  domain: string;
  year?: string;
  summary: string;
  pipeline: string[];
};

export const projects: Project[] = [
  {
    title: "BrainTumorAI V1",
    slug: "brain-tumor-ai",
    img: "/projects/brain-tumor-ai/ss1.webp",
    domain: "Medical Imaging",
    year: "2026",
    summary: "AI-based brain-tumour segmentation platform for MRI.",
    pipeline: ["MRI Scan", "Preprocessing", "Segmentation", "3D View & Report"],
  },
  {
    title: "VirtualMouse-AI",
    slug: "virtual-mouse",
    img: "/projects/virtual-mouse/ss1.webp",
    domain: "Computer Vision",
    summary: "Gesture-controlled mouse interaction using OpenCV and MediaPipe.",
    pipeline: ["Webcam", "Landmarks", "Gesture Logic", "Cursor Control"],
  },
  {
    title: "Real-Time Color Detection",
    slug: "color-detection",
    img: "/projects/color-detection/ss1.webp",
    domain: "Real-Time Vision",
    summary: "Live color and gesture detection for interactive vision workflows.",
    pipeline: ["Camera Feed", "Preprocessing", "Detection", "Visual Output"],
  },
  {
    title: "Sales Forecasting",
    slug: "sales-forecasting",
    img: "/projects/sales-forecasting/ss1.webp",
    domain: "Forecasting",
    summary: "Time-series forecasting workflow for business demand planning.",
    pipeline: ["Historical Data", "Cleaning", "Forecast Model", "Trend Insight"],
  },
  {
    title: "Stock Prediction",
    slug: "stock-prediction",
    img: "/projects/stock-prediction/ss1.webp",
    domain: "Predictive Modeling",
    summary: "Market movement prediction using sequential data and ML features.",
    pipeline: ["Price Data", "Features", "Model", "Prediction"],
  },
  {
    title: "DhakaConnect",
    slug: "dhaka-connect",
    img: "/projects/dhaka-connect/ss1.webp",
    domain: "Transport Systems",
    summary: "Route-finding system for bus navigation across Dhaka.",
    pipeline: ["Stops", "Routes", "Search", "Best Path"],
  },
  {
    title: "Car Rental System",
    slug: "car-rental",
    img: "/projects/car-rental/ss1.webp",
    domain: "Database Systems",
    summary: "Rental management system for bookings, users, and vehicle records.",
    pipeline: ["Customers", "Vehicles", "Bookings", "Reports"],
  },
];

export const orcidUrl = "https://orcid.org/0009-0004-8923-5777";

export type Reviewer = {
  name: string;
  role: string;
  detail: string;
  href?: string;
  /** Public record of completed reviews. */
  record?: { label: string; href: string };
};

export const reviewers: Reviewer[] = [
  {
    name: "IEEE Access",
    role: "Journal Reviewer",
    detail:
      "Assessed novelty, technical rigor, experimental validation, and reproducibility of AI-driven research.",
    href: "https://drive.google.com/drive/folders/16DryrTHQdm_0CUdq2gAPynleDBPF6XUF?usp=drive_link",
    record: { label: "Reviews recorded on ORCID", href: orcidUrl },
  },
  {
    name: "PLOS ONE",
    role: "Journal Reviewer",
    detail:
      "Reviewed interdisciplinary computational research connecting machine learning methods with real-world applications.",
    href: "https://drive.google.com/drive/folders/1BpxekP8Clpt-GF_u3GVDfhFnCbXdIkub?usp=drive_link",
  },
  {
    name: "IGI Global",
    role: "Book Chapter Reviewer",
    detail:
      "Evaluated scholarly chapters in emerging technologies, cybersecurity, and applied artificial intelligence systems.",
  },
];

/** Sidebar numbers, counted from the lists above so they stay up to date. */
export const siteStats = [
  {
    label: "Published & Accepted",
    value: String(publications.filter(({ type }) => type !== "Dataset").length),
  },
  { label: "Reviewer Roles", value: String(reviewers.length) },
  { label: "CGPA", value: "3.87" },
  { label: "Projects", value: String(projects.length) },
];
