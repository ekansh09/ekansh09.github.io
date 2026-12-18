// All site content lives here. Edit this file to update the portfolio;
// the components only lay it out.

export const PERSON = {
  name: 'Ekansh Chauhan',
  identity: 'AI Engineer & Cancer Researcher',
  location: 'Glasgow, United Kingdom',
  email: '3068652c@student.gla.ac.uk',
  resume: '/assets/ekansh_resume.pdf',
  portrait: {
    src: '/images/profile/ekansh-960.webp',
    srcSet: '/images/profile/ekansh-480.webp 480w, /images/profile/ekansh-960.webp 960w',
    alt: 'Portrait of Ekansh Chauhan outdoors',
  },
} as const;

export const LINKS = {
  scholar: 'https://scholar.google.com/citations?user=sRA8oqIAAAAJ',
  linkedin: 'https://www.linkedin.com/in/ekanshchauhan/',
  github: 'https://github.com/ekansh09',
} as const;

export const SEO = {
  title: 'Ekansh Chauhan | AI Engineer & Cancer Researcher',
  description:
    'AI engineer and cancer researcher at CRUK Scotland Institute and the University of Glasgow. LLM agents, foundation models, computer vision, spatial transcriptomics and computational pathology, and selected AI consulting.',
  url: 'https://ekansh09.github.io/',
  image: 'https://ekansh09.github.io/images/social/og-cover.jpg',
} as const;

export const EXPERTISE = [
  'LLMs and AI agents',
  'Foundation models',
  'Applied AI engineering',
  'Deep learning',
  'Computer vision',
  'Multimodal machine learning',
  'Computational pathology',
  'Spatial transcriptomics',
  'AI consulting',
] as const;

// The masthead is set like the title block of a paper: the identity is the
// title, the name and affiliations sit under it.
export const HERO = {
  affiliations: [
    {mark: '1', name: 'Cancer Research UK Scotland Institute, Glasgow'},
    {mark: '2', name: 'University of Glasgow'},
  ],
  abstract: [
    'I am an AI engineer and a PhD researcher at the Cancer Research UK Scotland Institute and the University of Glasgow. I work on LLM agents and foundation models, and my PhD develops deep learning methods that read tumour tissue images together with spatial gene expression. I am also part of ',
    {text: 'PREDICT-Meso', href: 'https://www.predictmeso.com/'},
    ', a European consortium studying the early stages of mesothelioma. Alongside research, I am glad to help teams design and ship machine learning, computer vision and LLM systems.',
  ] as Segment[],
};

// The label on the portrait cycles through these, carried over from the
// previous site.
export const ROLES = [
  {article: 'an', text: 'AI engineer'},
  {article: 'an', text: 'LLM engineer'},
  {article: 'an', text: 'ML consultant'},
  {article: 'a', text: 'cancer researcher'},
  {article: 'a', text: 'freelancer'},
] as const;

// Most visitors arrive with one of three questions. The masthead points each
// of them at the part of the page that answers it.
export const ROUTES = [
  {
    who: 'Need an AI system built',
    what: 'What I take on, and how a project starts',
    href: '#consulting',
  },
  {
    who: 'Working on cancer or spatial biology',
    what: 'Research themes and papers, including Nature 2026',
    href: '#research',
  },
] as const;

export const HIGHLIGHTS = [
  'Built a self-hosted AI agent that cut a research task from about 2.5 weeks to 11 minutes',
  'Co-author of a 2026 Nature study on colorectal cancer therapy resistance',
  'Poster prize at ESSB 2026, the European Society for Spatial Biology conference',
  'Winner of the AI-First Startup Hackathon, University of Glasgow, 2026',
] as const;

// Inline links inside prose are written as segments so the components can
// render them with the Link component.
export type Segment = string | {text: string; href: string};

export const ABOUT: Segment[][] = [
  [
    'I am an AI engineer, and I enjoy building things that are useful to the people who rely on them: LLM agents that help with research, foundation models, computer vision that runs on small devices, and deep learning for medical images billions of pixels in size.',
  ],
  [
    'My PhD in Cancer Sciences (AI) is at the ',
    {text: 'Cancer Research UK (CRUK) Scotland Institute', href: 'https://www.crukscotlandinstitute.ac.uk/'},
    ' and the ',
    {text: 'University of Glasgow', href: 'https://www.gla.ac.uk/'},
    ', supervised by ',
    {
      text: 'Prof. Crispin Miller',
      href: 'https://www.crukscotlandinstitute.ac.uk/cruk-si-research/cruk-si-research-groups/crispin-miller-computational-biology.html',
    },
    ' and ',
    {text: 'Prof. Kevin Blyth', href: 'https://www.gla.ac.uk/schools/cancersciences/staff/kevinblyth/'},
    '. It studies cell interactions in the tumour microenvironment, developing deep learning methods that combine spatial transcriptomics with histopathology images. I am part of ',
    {text: 'PREDICT-Meso', href: 'https://www.predictmeso.com/'},
    ', a European consortium studying the early stages of mesothelioma.',
  ],
  [
    'Before that, I completed a Master’s by Research at ',
    {text: 'IIIT Hyderabad', href: 'https://www.iiit.ac.in/'},
    ' in the Cancer Diagnostics (DIAG) lab with ',
    {text: 'Prof. Vinod P.K.', href: 'https://scholar.google.co.in/citations?user=c_V3bGgAAAAJ&hl=en'},
    ' and ',
    {text: 'Prof. C.V. Jawahar', href: 'https://scholar.google.com/citations?user=U9dH-DoAAAAJ&hl=en'},
    ', working on deep learning for tumour classification from histopathology images.',
  ],
  [
    'Alongside research, I work with research groups, startups and product teams on selected consulting projects: machine learning and deep learning systems, LLM agents and chatbots, and computer vision, in healthcare, product, lifestyle, fintech and science.',
  ],
];

export type Publication = {
  title: string;
  authors: string; // "Ekansh Chauhan" is emphasised when rendered
  venue: string;
  year: number;
  image: {name: string; alt: string; subject: string};
  // A plain-language summary written from the paper itself: one fact that
  // shows why the problem matters, then the problem, what was done and what
  // was found.
  summary: {
    figure: {value: string; label: string};
    problem: string;
    approach: string;
    result: string;
  };
  links: {label: string; href: string}[];
};

export const PUBLICATIONS: Publication[] = [
  {
    title: 'MAPK-driven epithelial cell plasticity drives colorectal cancer therapeutic resistance',
    authors: 'Mark White, Megan L. Mills, Laura M. Millett, …, Ekansh Chauhan, et al.',
    venue: 'Nature',
    year: 2026,
    image: {name: 'mapk', subject: 'Bowel cancer', alt: 'Illustration of the large intestine highlighting colorectal cancer'},
    summary: {
      figure: {value: 'Half', label: 'or more of all bowel cancers are driven by the faulty growth genes these new drugs target'},
      problem:
        'Many bowel cancers are driven by faulty genes that keep a cell’s “grow” switch stuck on. New drugs turn that switch off, but tumours usually find a way around them and keep growing.',
      approach:
        'Working with mice that develop bowel cancer, the team read which genes each tumour cell was using, cell by cell and mapped across the tumour, before and after treatment.',
      result:
        'Within 4 days the cancer cells change identity instead of dying, becoming a different, stem-cell-like type that the drug cannot stop. Small, early tumours that had spread had not yet learned this trick and almost vanished with treatment, which points to treating earlier, or blocking the switch, to make these drugs work.',
    },
    links: [{label: 'Paper', href: 'https://www.nature.com/articles/s41586-025-09916-w'}],
  },
  {
    title: 'Contrasting low- and high-resolution features for HER2 scoring using deep learning',
    authors: 'Ekansh Chauhan, Anila Sharma, Amit Sharma, et al.',
    venue: 'Journal of Pathology Informatics',
    year: 2025,
    image: {name: 'her2', subject: 'Breast cancer', alt: 'HER2-stained breast tissue slide with a patch grid and magnified view'},
    summary: {
      figure: {value: 'No. 1', label: 'most common cancer among women worldwide, and this one protein test helps decide each patient’s treatment'},
      problem:
        'Which drug a breast cancer patient gets depends partly on how much of one protein sits on their cancer cells: none, a little or a lot. Newer drugs can help the “a little” group, but judging this by eye under a microscope is slow, and experts often disagree.',
      approach:
        'We collected stained tissue slides from 500 breast cancer patients, each scored by two pathologists, and taught computer models to give the same three-level score.',
      result:
        'The best model matched the pathologists on about 5 slides in 6. It looked at the whole slide at once, in low detail, rather than zooming into small pieces, and stayed consistent across repeated tests. Its mistakes were mostly between “none” and “a little”, where the differences in staining are faint.',
    },
    links: [
      {label: 'Paper', href: 'https://doi.org/10.1016/j.jpi.2025.100529'},
      {label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/41446275/'},
    ],
  },
  {
    title: 'IPD-Brain: An Indian histopathology dataset for glioma subtype classification',
    authors: 'Ekansh Chauhan, Amit Sharma, Megha S Uppin, C.V. Jawahar & P.K. Vinod',
    venue: 'Nature Scientific Data',
    year: 2024,
    image: {name: 'ipd_brain', subject: 'Brain tumours', alt: 'Cross-section of a human brain with histopathology-style cellular detail'},
    summary: {
      figure: {value: '12–15 months', label: 'typical survival for the most aggressive of these brain tumours, even with intensive treatment'},
      problem:
        'The most common brain tumours are diagnosed from how the tissue looks under a microscope, plus extra lab tests. Computer models could help, but the shared collections they learn from mostly come from a narrow range of patients, often with poorer-quality tissue.',
      approach:
        'We scanned and published 547 high-quality tissue slides from 367 patients in India, one of the largest such collections in Asia, with each patient’s diagnosis and test results, free for any researcher to use.',
      result:
        'Models trained on it could tell a tumour’s type and grade, and predict some of those extra lab results, from the standard slide alone. They sorted tumours into low or high grade (less or more aggressive) correctly about 9 times in 10.',
    },
    links: [
      {label: 'Paper', href: 'https://doi.org/10.1038/s41597-024-04225-9'},
      {label: 'Code', href: 'https://github.com/ekansh09/'},
    ],
  },
  {
    title: 'Lupus Nephritis Subtype Classification with only Slide Level Labels',
    authors: 'Amit Sharma, Ekansh Chauhan, Megha S Uppin, Liza Rajasekhar, C.V. Jawahar & P.K. Vinod',
    venue: 'MIDL',
    year: 2024,
    image: {name: 'lupus', subject: 'Lupus and the kidney', alt: 'Anatomical cross-section illustration of a kidney'},
    summary: {
      figure: {value: 'Up to half', label: 'of adults with lupus develop kidney disease, and 1 to 3 in 10 of them go on to kidney failure (US National Institutes of Health)'},
      problem:
        'Lupus is a disease in which the immune system attacks the body, and it can damage the kidneys. Doctors classify that damage from a kidney biopsy, which has meant experts marking up each of the kidney’s tiny filters by hand: slow work that is hard to scale.',
      approach:
        'We built LupusNet, a model that learns from a single label for the whole biopsy slide, and trained it on the largest collection of its kind, from patients in India.',
      result: 'Without any of that marking by hand, it told the two main types of damage apart about four times out of five.',
    },
    links: [
      {label: 'Paper', href: 'https://openreview.net/forum?id=c1AfNZoSyQ'},
      {label: 'Code', href: 'https://github.com/ekansh09/'},
    ],
  },
  {
    title: 'LRH-Net: A Multi-level Knowledge Distillation Approach for Low-Resource Heart Network',
    authors: 'Ekansh Chauhan, Swathi Guptha, Likith Reddy & Bapi Raju',
    venue: 'MICCAI Workshop (FAIR)',
    year: 2022,
    image: {name: 'lrhnet', subject: 'Heart disease', alt: 'Cross-sectional illustration of a human heart'},
    summary: {
      figure: {value: '17.9 million', label: 'people died of heart and blood-vessel disease in one year, about a third of all deaths worldwide (WHO)'},
      problem:
        'A heart trace (ECG) can reveal heart disease early, but the usual test uses 12 sensors on the body, and the AI models that read it need far more computing power than a wearable has.',
      approach:
        'We built a tiny model that reads fewer sensors and learns from bigger “teacher” models that had seen all twelve, like a student learning from experts. We tested it on 43,101 heart recordings covering 24 conditions.',
      result:
        'It is 106 times smaller and runs 76% faster than its teacher, and learning from the teachers made it up to 3.25% better at reading fewer sensors: small enough for a wearable device.',
    },
    links: [
      {label: 'Paper', href: 'https://link.springer.com/chapter/10.1007/978-3-031-18523-6_18'},
      {label: 'Code', href: 'https://github.com/ekansh09/'},
    ],
  },
];

export const RESEARCH_THEMES = [
  {
    title: 'Spatial transcriptomics × histopathology',
    body: 'Learning joint representations of gene expression and tissue morphology to map cell interactions in the tumour microenvironment, with a focus on mesothelioma.',
  },
  {
    title: 'Computational pathology',
    body: 'Weakly supervised and multiple-instance learning on whole-slide images for tumour subtyping, grading and biomarker scoring, including HER2, glioma and lupus nephritis.',
  },
  {
    title: 'Efficient medical AI',
    body: 'Knowledge distillation and compact models for clinical signals, so useful models can run where compute is scarce.',
  },
] as const;

export type NewsItem = {date: string; label: string; kind: string; text: Segment[]};

export const NEWS: NewsItem[] = [
  {
    date: '2026-10-01',
    label: 'Oct 2026',
    kind: 'Award',
    text: [
      'Won the poster prize at ',
      {text: 'ESSB 2026', href: 'https://spatialbiologysociety.eu/conference-2026'},
      ', the 3rd Annual Conference of the European Society for Spatial Biology.',
    ],
  },
  {
    date: '2026-06-12',
    label: 'Jun 2026',
    kind: 'Award',
    text: [
      'Won the ',
      {text: 'AI-First Startup Hackathon', href: 'https://www.glasgowunisrc.org/events/15776/12167/'},
      ', organised by the Startup Unicorn Club at the University of Glasgow.',
    ],
  },
  {
    date: '2026-05-18',
    label: 'May 2026',
    kind: 'Outreach',
    text: ['Attended ', {text: 'Pint of Science', href: 'https://pintofscience.co.uk/'}, '.'],
  },
  {
    date: '2026-04-23',
    label: 'Apr 2026',
    kind: 'Conference',
    text: [
      'Attended the ',
      {
        text: 'PREDICT-Meso International Conference',
        href: 'https://www.predictmeso.com/predict-meso-international-conference/',
      },
      '.',
    ],
  },
  {
    date: '2025-11-24',
    label: 'Nov 2025',
    kind: 'Publication',
    text: [
      'Co-authored a ',
      {text: 'Nature study', href: 'https://www.nature.com/articles/s41586-025-09916-w'},
      ' on MAPK-driven plasticity and colorectal cancer therapy resistance.',
    ],
  },
  {
    date: '2025-11-14',
    label: 'Nov 2025',
    kind: 'Publication',
    text: [
      'Published our HER2 scoring study in the ',
      {text: 'Journal of Pathology Informatics', href: 'https://doi.org/10.1016/j.jpi.2025.100529'},
      '.',
    ],
  },
];

export const NEWS_ARCHIVE: {year: string; items: {when: string; text: Segment[]}[]}[] = [
  {
    year: '2025',
    items: [
      {when: 'July', text: ['Completed my first-year Annual Review at CRUK Scotland Institute.']},
      {
        when: 'June',
        text: [
          'Presented a poster at ',
          {
            text: 'AI × BIO',
            href: 'https://coursesandconferences.wellcomeconnectingscience.org/event/ai-x-bio-20250623/',
          },
          ' at the Wellcome Genome Campus.',
        ],
      },
      {
        when: 'June',
        text: [
          'Presented a poster at ',
          {text: 'IPSCC', href: 'https://www.ipscc2025.com/'},
          ' at the CRUK Manchester Institute.',
        ],
      },
      {
        when: 'June',
        text: [
          'Built a multimodal breast-cancer subtype model at the ',
          {text: 'CompBio Hackathon', href: 'https://glasgow-compbio.github.io/events/202506_Hackathon/'},
          '.',
        ],
      },
      {
        when: 'May',
        text: [
          'Attended the ',
          {text: 'Beatson International Cancer Conference', href: 'https://www.beatsonconference.org/'},
          '.',
        ],
      },
      {
        when: 'March',
        text: ['Joined ', {text: 'ML in Science', href: 'https://mlinscience.gitlab.io/'}, ' as an organiser.'],
      },
    ],
  },
  {
    year: '2024',
    items: [
      {
        when: 'December',
        text: [
          'Publication in ',
          {text: 'Nature Scientific Data', href: 'https://doi.org/10.1038/s41597-024-04225-9'},
          '.',
        ],
      },
      {when: 'November', text: ['Joined CRUK Scotland Institute as a PhD student.']},
      {when: 'September', text: ['Secured a funded PhD at CRUK Scotland Institute and the University of Glasgow.']},
      {when: 'July', text: ['Paper accepted at MIDL 2024.']},
      {
        when: 'March',
        text: [
          'Presented a poster at the ',
          {text: 'R&D Showcase', href: 'https://blogs.iiit.ac.in/monthly_news/rd-showcase-2024-2/'},
          '.',
        ],
      },
    ],
  },
  {
    year: '2022–23',
    items: [
      {
        when: 'Jan 2023',
        text: [
          'Presented a poster at the ',
          {text: 'R&D Showcase', href: 'https://blogs.iiit.ac.in/monthly_news/rd-showcase/'},
          '.',
        ],
      },
      {when: 'Sep 2022', text: ['Paper accepted at FAIR, a MICCAI workshop.']},
      {
        when: 'Jan 2022',
        text: ['Joined the Master’s by Research at IIIT Hyderabad, funded by DST, Government of India.'],
      },
    ],
  },
];

export const CONSULTING = {
  intro:
    'I help research groups, startups and product teams turn technically difficult AI ideas into clear, testable systems, from first feasibility study to a model in production.',
  services: [
    {
      title: 'AI strategy and prototyping',
      body: 'Problem framing, feasibility studies, model selection and focused proofs of concept.',
    },
    {
      title: 'LLM agents and chatbots',
      body: 'Retrieval-augmented generation, agentic workflows, domain-specific assistants and fine-tuned foundation models.',
    },
    {
      title: 'Computer vision and multimodal ML',
      body: 'Classification, segmentation and multimodal learning, with evaluation built for the domain.',
    },
    {
      title: 'Healthcare and scientific AI',
      body: 'Computational pathology, biomedical imaging and omics, built with research-grade rigour.',
    },
    {
      title: 'Research engineering',
      body: 'Reproducible ML pipelines, scientific software, experiment design and technical collaboration.',
    },
  ],
} as const;

// Systems built and shipped, from the résumé. Each leads with its outcome.
export type Build = {
  title: string;
  where: string;
  when: string;
  outcome: {value: string; label: string};
  body: string;
  stack: string;
  links?: {label: string; href: string}[];
};

export const ENGINEERING: {
  lead: string;
  builds: Build[];
  stack: {label: string; items: string}[];
  stackNote: string;
} = {
  lead: 'A few things I have built so far, from LLM agents on a research cluster to models for tissue images and computer vision on a Raspberry Pi.',
  builds: [
    {
      title: 'Self-hosted biomedical AI agent',
      where: 'Cancer Research UK Scotland Institute',
      when: '2026',
      outcome: {value: '11 minutes', label: 'for a representative research task that took about 2.5 weeks without it'},
      body: 'A multi-user AI agent on the institute’s own computing cluster. It connects language models to Python, R, bioinformatics tools and scientific databases, and takes a task from reading the literature through data analysis and running code to proposing hypotheses. Each agent’s code runs in its own sandbox, behind a reverse proxy, with every step traced.',
      stack: 'LLM agents · Apptainer · Bubblewrap · Langfuse · HPC',
    },
    {
      title: 'Linking gene expression with tissue images',
      where: 'PhD, Cancer Research UK Scotland Institute',
      when: '2024–present',
      outcome: {value: 'Pan-cancer', label: 'validated on 10x Xenium spatial data from several cancer types'},
      body: 'My PhD work: a multimodal framework that pairs deep learning with sparse canonical correlation analysis, to connect the genes each cell is using with how the tissue around it looks under the microscope. It found statistically significant links between gene expression and tissue structure.',
      stack: 'PyTorch · sparse CCA · spatial transcriptomics · histopathology',
    },
    {
      title: 'Lightweight medical question answering',
      where: 'Megathon ’24, Hyderabad',
      when: '2024',
      outcome: {value: '13.5 → 2.5 GB', label: 'model size after distillation and quantisation'},
      body: 'A medical question-answering system with retrieval, made small enough to run on edge devices.',
      stack: 'LangChain · FAISS · distillation · quantisation',
      links: [{label: 'Code', href: 'https://github.com/ekansh09/Smart-Lightweight-Medical-Query-System'}],
    },
    {
      title: 'Computer vision on small devices',
      where: 'Game Theory, Bangalore',
      when: '2023–24',
      outcome: {value: 'Real time', label: 'footfall tracking on a Raspberry Pi 5 and a Jetson Nano'},
      body: 'People counting deployed on low-power devices, optimised for inference with TensorRT, and a cloud system that tracks a badminton shuttlecock in 3D from several cameras.',
      stack: 'YOLOv8 · TensorRT · multi-camera triangulation',
    },
    {
      title: 'Deep learning for gigapixel pathology slides',
      where: 'CVIT, IIIT Hyderabad',
      when: '2021–24',
      outcome: {value: '83.52% F1', label: 'on breast cancer subtyping, 5.35% above benchmarks'},
      body: 'Interpretable pipelines for whole-slide images, each billions of pixels, and a curated data lake of slides from 7+ cancer types, including brain, lung and oral cancers.',
      stack: 'PyTorch · multiple-instance learning · whole-slide imaging',
    },
  ],
  stack: [
    {label: 'LLMs and agents', items: 'RAG, MCP, AI agents, LangChain, FAISS, LLM evaluation'},
    {label: 'Machine learning', items: 'PyTorch, Transformers, foundation models, computer vision, multimodal learning'},
    {label: 'Model serving', items: 'vLLM, Ollama, Hugging Face, TensorRT'},
    {label: 'Backend and data', items: 'FastAPI, REST APIs, PostgreSQL, Redis, MinIO'},
    {label: 'Infrastructure and MLOps', items: 'Docker, Bubblewrap, Nginx, MLflow, Langfuse, Slurm, HPC, Git, CI/CD'},
    {label: 'Languages', items: 'Python, Java, SQL'},
  ],
  stackNote: 'And a good deal more picked up along the way. I am always keen to learn something new.',
};

export type TimelineEntry = {
  org: string;
  role: string;
  period: string;
  detail?: string;
  logo: {src: string; alt: string};
};

export const EDUCATION: TimelineEntry[] = [
  {
    org: 'CRUK Scotland Institute & University of Glasgow',
    role: 'PhD, Cancer Sciences (AI)',
    period: 'Nov 2024 – present',
    detail: 'Funded by a Cancer Research UK Core Fellowship',
    logo: {src: '/images/affiliations/cruk.webp', alt: 'CRUK Scotland Institute'},
  },
  {
    org: 'IIIT Hyderabad',
    role: 'MS by Research, Computer Science (AI) · CGPA 9.17',
    period: 'Jan 2022 – Dec 2024',
    detail:
      'Thesis: Deep Learning for Cancer Subtype Classification from Histopathology Images. Funded by a Department of Science and Technology (Government of India) fellowship',
    logo: {src: '/images/affiliations/iiit-logo.webp', alt: 'IIIT Hyderabad'},
  },
  {
    org: 'Maharaja Agrasen Institute of Technology, Delhi',
    role: 'BTech, Information Technology · CGPA 8.66',
    period: 'Aug 2017 – Jun 2021',
    logo: {src: '/images/affiliations/mait.webp', alt: 'MAIT Delhi'},
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    org: 'CRUK Scotland Institute, Glasgow',
    role: 'Research Fellow, Computational Biology',
    period: 'Nov 2024 – present',
    detail:
      'Multimodal deep learning that links single-cell gene expression with tissue images, validated on pan-cancer 10x Xenium data. Built the institute’s self-hosted AI agent.',
    logo: {src: '/images/affiliations/cruk.webp', alt: 'CRUK Scotland Institute'},
  },
  {
    org: 'CVIT, IIIT Hyderabad',
    role: 'Research Fellow, Cancer Diagnostics',
    period: 'May 2021 – Oct 2024',
    detail:
      'Interpretable deep learning for gigapixel pathology slides, and a data lake spanning 7+ cancer types. 83.52% F1 on breast cancer subtyping.',
    logo: {src: '/images/affiliations/iiit-logo.webp', alt: 'IIIT Hyderabad'},
  },
  {
    org: 'Game Theory, Bangalore',
    role: 'Computer Vision Intern',
    period: 'Dec 2023 – Feb 2024',
    detail:
      'Real-time footfall tracking on Raspberry Pi 5 and Jetson Nano with TensorRT, and cloud 3D shuttlecock tracking with YOLOv8 and multi-camera triangulation.',
    logo: {src: '/images/affiliations/game_theory.webp', alt: 'Game Theory'},
  },
  {
    org: 'IIIT Hyderabad',
    role: 'Teaching Assistant, Advanced NLP and Cognitive Science',
    period: '2022 – 2024',
    logo: {src: '/images/affiliations/iiit-logo.webp', alt: 'IIIT Hyderabad'},
  },
  {
    org: 'IIT (BHU), Varanasi',
    role: 'Research Intern, IoT & ML',
    period: 'Jun 2020 – Jul 2020',
    logo: {src: '/images/affiliations/iit_bhu.webp', alt: 'IIT BHU'},
  },
  {
    org: 'KGGS Surjannagar',
    role: 'Visiting Senior Secondary Teacher, Mathematics & Chemistry',
    period: '2019 – 2023',
    logo: {src: '/images/affiliations/kggs.webp', alt: 'KGGS'},
  },
  {
    org: 'UI-Educon, Delhi',
    role: 'Affiliated Member, Ideation & Strategy',
    period: 'Feb 2019 – Jul 2023',
    logo: {src: '/images/affiliations/ui_educon.webp', alt: 'UI-Educon'},
  },
];

export const QUICK_FACTS = [
  {label: 'Now', value: 'Research fellow and PhD (AI) · CRUK Scotland Institute'},
  {label: 'Before', value: 'MS by Research (AI) · IIIT Hyderabad'},
  {label: 'Open to', value: 'Collaborations, consulting and speaking'},
] as const;

export const CONTACT_TOPICS = [
  'Research collaboration',
  'LLM agents and chatbots',
  'Deep learning model development',
  'AI strategy and prototyping',
  'Computer vision and multimodal ML',
  'Cancer AI and computational pathology',
  'Healthcare and scientific AI',
  'Research engineering',
  'Speaking or teaching',
  'Just a conversation',
  'Other',
] as const;

// Web3Forms public access key (designed to be public; it only allows
// submissions to the owner's inbox). Carried over from the previous site.
export const WEB3FORMS_KEY = '49cf9cbe-505b-4d50-93ee-504200751b08';

export const NAV = [
  {id: 'about', label: 'About'},
  {id: 'engineering', label: 'Engineering'},
  {id: 'research', label: 'Research'},
  {id: 'news', label: 'News'},
  {id: 'consulting', label: 'Consulting'},
  {id: 'background', label: 'Background'},
] as const;
