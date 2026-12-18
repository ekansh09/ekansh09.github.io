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
    'AI engineer and cancer researcher at CRUK Scotland Institute and the University of Glasgow. Computational pathology, spatial transcriptomics, multimodal machine learning, LLMs and AI agents, and selected AI consulting.',
  url: 'https://ekansh09.github.io/',
  image: 'https://ekansh09.github.io/images/social/og-cover.jpg',
} as const;

export const EXPERTISE = [
  'Computational pathology',
  'Spatial transcriptomics',
  'Multimodal machine learning',
  'Deep learning',
  'Computer vision',
  'LLMs and AI agents',
  'Applied AI engineering',
  'AI consulting',
] as const;

// The masthead is set like the title block of a paper: the identity is the
// title, the name and affiliations sit under it.
export const HERO = {
  affiliations: [
    {mark: '1', name: 'Cancer Research UK Scotland Institute, Glasgow'},
    {mark: '2', name: 'University of Glasgow'},
  ],
  abstract:
    'I am a PhD researcher at the Cancer Research UK Scotland Institute and the University of Glasgow, building methods that combine spatial transcriptomics and histopathology images. Alongside research, I help teams design and ship machine learning, computer vision and LLM systems.',
} as const;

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
  {
    who: 'Hiring or recruiting',
    what: 'Education, experience and the full résumé',
    href: '#background',
  },
] as const;

export const HIGHLIGHTS = [
  'Co-author of a 2026 Nature study on colorectal cancer therapy resistance',
  'Poster prize at ESSB 2026, the European Society for Spatial Biology conference',
  'Winner of the AI-First Startup Hackathon, University of Glasgow, 2026',
] as const;

// Inline links inside prose are written as segments so the components can
// render them with the Link component.
export type Segment = string | {text: string; href: string};

export const ABOUT: Segment[][] = [
  [
    'I am pursuing a PhD in Cancer Sciences (AI) at the ',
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
    '. My research studies cell interactions in the tumour microenvironment, developing deep learning methods that combine spatial transcriptomics with histopathology images. I am part of ',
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
  // A plain-language summary, written from the paper's own abstract: one
  // headline figure, then the problem, what was done and what was found.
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
    image: {name: 'mapk', subject: 'The large intestine', alt: 'Illustration of the large intestine highlighting colorectal cancer'},
    summary: {
      figure: {value: '4 days', label: 'for bowel tumour cells in mice to change identity under a KRAS-blocking drug'},
      problem:
        'New drugs block the MAPK growth signal behind many bowel cancers (KRAS is mutated in 40–50% of them, BRAF in 10%), but tumours usually stop responding.',
      approach:
        'In mouse models of advanced bowel cancer, the team followed tumour cells under these drugs with single-cell and spatial gene-expression maps.',
      result:
        'Instead of dying, the cells switch to a different stem-like state that keeps dividing. Early metastases, before that flexibility develops, responded almost completely, and tumours that cannot switch (with RNF43 mutations) respond strongly, explaining exceptional responses seen in some patients.',
    },
    links: [{label: 'Paper', href: 'https://www.nature.com/articles/s41586-025-09916-w'}],
  },
  {
    title: 'Contrasting low- and high-resolution features for HER2 scoring using deep learning',
    authors: 'Ekansh Chauhan, Anila Sharma, Amit Sharma, et al.',
    venue: 'Journal of Pathology Informatics',
    year: 2025,
    image: {name: 'her2', subject: 'Breast tissue, HER2 stained', alt: 'HER2-stained breast tissue slide with a patch grid and magnified view'},
    summary: {
      figure: {value: '83.52%', label: 'F1 score for sorting HER2 into 0, low and high, ahead of every other method we tested'},
      problem:
        'Breast cancer treatment depends on scoring the HER2 marker as 0, low or high, and new drugs may help HER2-low patients. Scoring by eye is slow, and pathologists often disagree.',
      approach:
        'We built a dataset of HER2 slides from 500 patients, each scored by two pathologists, and compared three kinds of deep learning model: whole-slide, slide-as-a-bag-of-patches and patch-by-patch.',
      result:
        'The simplest won: a network that looks at the whole slide at low resolution, steady across ten test splits. Its remaining mistakes sit between HER2-0 and HER2-low, where the staining differences are subtle.',
    },
    links: [
      {label: 'Paper', href: 'https://doi.org/10.1016/j.jpi.2025.100529'},
      {label: 'PubMed', href: 'https://pubmed.ncbi.nlm.nih.gov/41446275/'},
    ],
  },
  {
    title:
      'Multiple Instance Learning for Glioma Subtype, Grading and IHC biomarkers using H&E Stained WSIs: An Indian Cohort Study',
    authors: 'Ekansh Chauhan, Amit Sharma, Megha S Uppin, C.V. Jawahar & P.K. Vinod',
    venue: 'Nature Scientific Data',
    year: 2024,
    image: {name: 'ipd_brain', subject: 'The brain', alt: 'Cross-section of a human brain with histopathology-style cellular detail'},
    summary: {
      figure: {value: '92.64%', label: 'AUC for telling low- from high-grade glioma, from a routine tissue slide'},
      problem:
        'Diagnosing gliomas combines what the tissue looks like with molecular tests on extra stained slides, and most public brain-tumour slide collections use frozen tissue with poorer detail, from a narrow range of populations.',
      approach:
        'We released IPD-Brain: 547 high-quality slides from 367 Indian patients, perhaps the largest such collection in Asia, with clinical details and biomarker results for each, open to all researchers.',
      result:
        'Models trained on it read glioma subtype, grade and biomarkers such as Ki67 straight from the routine slide, without the extra stains.',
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
    image: {name: 'lupus', subject: 'The kidney', alt: 'Anatomical cross-section illustration of a kidney'},
    summary: {
      figure: {value: '91%', label: 'AUC in telling the membranous and diffuse classes of lupus nephritis apart'},
      problem:
        'Classifying lupus nephritis, kidney damage caused by lupus, has meant experts labelling every glomerulus (the kidney’s tiny filters) on each slide, which is slow and hard to scale.',
      approach:
        'LupusNet learns from a single label per slide. We trained it on the largest multi-stained lupus nephritis slide dataset of its kind, from Indian patients.',
      result: 'Without any glomerulus-level labels it reached an F1 score of 77.3% and an accuracy of 81.1%.',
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
    image: {name: 'lrhnet', subject: 'The heart', alt: 'Cross-sectional illustration of a human heart'},
    summary: {
      figure: {value: '106×', label: 'fewer parameters than the large model it learns from'},
      problem:
        'Heart disease causes about a third of deaths worldwide. Spotting it in an ECG usually takes 12 electrodes and large models that need a lot of memory, out of reach for wearables.',
      approach:
        'LRH-Net is a network of just 84,516 parameters that reads fewer leads and is taught by larger “teacher” models trained on all twelve. We trained and tested it on 43,101 ECGs covering 24 conditions.',
      result:
        'It runs 76% faster than its teacher, and the teaching lifted its performance on fewer leads by up to 3.25%: small enough for a wearable device.',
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
    logo: {src: '/images/affiliations/cruk.webp', alt: 'CRUK Scotland Institute'},
  },
  {
    org: 'IIIT Hyderabad',
    role: 'MS by Research, Computer Science (AI) · CGPA 9.17',
    period: 'Jan 2022 – Dec 2024',
    detail: 'Thesis: Deep Learning for Cancer Subtype Classification from Histopathology Images',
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
    org: 'iHub-Data, Hyderabad',
    role: 'Research Fellow, Healthcare & AI',
    period: 'May 2021 – May 2022',
    logo: {src: '/images/affiliations/ihub_data.webp', alt: 'iHub-Data'},
  },
  {
    org: 'Game Theory, Bangalore',
    role: 'Intern, Computer Vision',
    period: 'May 2021 – May 2022',
    logo: {src: '/images/affiliations/game_theory.webp', alt: 'Game Theory'},
  },
  {
    org: 'IIIT Hyderabad',
    role: 'Teaching Assistant, NLP, Cognitive Science & AI',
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
  {label: 'Now', value: 'PhD, Cancer Sciences (AI) · CRUK Scotland Institute'},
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
  {id: 'research', label: 'Research'},
  {id: 'news', label: 'News'},
  {id: 'consulting', label: 'Consulting'},
  {id: 'background', label: 'Background'},
] as const;
