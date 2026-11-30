// All content is transcribed from the CV and certificates in `cv&certificates/`.
// Update this file to change what appears on the site.

// Vite sets this to the deployment base (e.g. `/my-portfolio/` on GitHub Pages).
export const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Dr Myo Win Aung',
  initials: 'MWA',
  photo: `${base}profile/DrMyoWinAung.jpg`,
  role: 'Data Analyst',
  secondaryRole: 'Monitoring & Evaluation',
  location: 'Yangon, Myanmar',
  email: 'mwaung1189@gmail.com',
  phone: '+959-5072094',
  cvFile: `${base}cv/DrMyoWinAung_Resume.pdf`,
  tagline: 'Turning field data into decisions that move programmes forward.',
  summary: [
    'Data analyst and public-health programme professional with 10+ years across sexual and reproductive health (SRH) monitoring, evaluation and service delivery.',
    'I design data systems and Power BI dashboards, lead paper-to-digital transitions with Kobo, and train teams to use evidence for planning and resource allocation. Medical doctor by training, with a postgraduate diploma in International Relations.',
  ],
  stats: [
    { value: '10+', label: 'Years in practice' },
    { value: '5', label: 'Roles across M&E and health' },
    { value: '9', label: 'Certificates earned' },
  ],
  focus: [
    'Data analysis & visualisation',
    'Monitoring & evaluation',
    'Programme implementation',
    'Training facilitation',
  ],
  languages: [
    { name: 'Burmese', level: 'Native' },
    { name: 'English', level: 'Professional' },
    { name: 'French', level: 'Basic' },
  ],
}

export const selectedWork = [
  {
    number: '01',
    kind: 'Data visualisation',
    title: 'Programme dashboards in Power BI',
    summary:
      'Designed and built interactive Power BI dashboards for real-time insight and routine SRH programme reporting.',
    detail:
      'Connected field reporting to the questions programme and M&E teams ask each week, so data could inform strategic planning and resource allocation.',
    tags: ['Power BI', 'Dashboards', 'SRH'],
  },
  {
    number: '02',
    kind: 'Systems change',
    title: 'Paper-to-digital data collection',
    summary:
      'Led the transition from paper-based collection to digital tools including Kobo across multiple field sites.',
    detail:
      'Focused on data accuracy, completeness and timeliness, adapting tools and processes to Myanmar’s political and humanitarian context.',
    tags: ['Kobo', 'Data quality', 'Field systems'],
  },
  {
    number: '03',
    kind: 'Monitoring & evaluation',
    title: 'M&E frameworks and quality audits',
    summary:
      'Designed data systems and monitoring frameworks for SRH programmes and conducted regular internal data quality audits.',
    detail:
      'Aligned indicators and data use with project goals while working with technical and programme teams to keep evidence decision-ready.',
    tags: ['M&E', 'Audits', 'Indicator design'],
  },
  {
    number: '04',
    kind: 'Capacity building',
    title: 'Training and supervision toolkit',
    summary:
      'Developed training materials, operational guidelines and supervision tools for staff, providers and community health workers.',
    detail:
      'Facilitated training and mentorship that helped teams adopt data tools and maintain service quality standards.',
    tags: ['Training', 'Facilitation', 'Guidelines'],
  },
]

export const experience = [
  {
    period: '2025 – 2026',
    role: 'Data Analyst',
    organisation: 'MSI Reproductive Choices, Myanmar',
    logo: 'MSI',
    current: true,
    highlights: [
      'Designed and managed data systems and frameworks for SRH programme monitoring and evaluation.',
      'Developed interactive Power BI dashboards for real-time insights and reporting.',
      'Analysed data with Python and Excel to identify trends and inform interventions.',
      'Led the transition from paper-based data collection to digital tools such as Kobo.',
      'Ensured accuracy, completeness and timeliness of data across multiple field sites.',
      'Trained staff on data tools and analytics, and adapted processes to local humanitarian challenges.',
    ],
  },
  {
    period: '2019 – 2024',
    role: 'Assistant Project Manager — Monitoring & Evaluation (Respond Project)',
    organisation: 'MSI Reproductive Choices, Myanmar',
    logo: 'MSI',
    highlights: [
      'Planned and monitored SRH services for timely and effective delivery.',
      'Supported M&E systems and frameworks for tracking programme performance.',
      'Conducted and analysed regular internal data quality audits of SRH services.',
      'Developed training materials, operational guidelines and supervision tools.',
      'Reported and analysed project data with M&E teams for evidence-based decisions.',
      'Supported budget tracking, donor reporting and DFAT compliance.',
    ],
  },
  {
    period: '2018 – 2019',
    role: 'Medical Trainer',
    organisation: 'DKT International Myanmar',
    logo: 'DKT',
    highlights: [
      'Delivered clinical SRH training to private-sector providers and midwives.',
      'Facilitated contraceptive method training sessions across target regions.',
      'Conducted post-training assessments and follow-up support to reinforce skills.',
      'Collaborated with the Ministry of Health and technical teams on training materials and curricula.',
    ],
  },
  {
    period: '2016 – 2018',
    role: 'Center Manager',
    organisation: 'MSI Reproductive Choices, Myanmar',
    logo: 'MSI',
    highlights: [
      'Oversaw daily operations of SRH service centres in Gangaw, Seikphyu, Monywa and Bago.',
      'Supervised clinical and non-clinical staff and maintained service quality and data integrity.',
      'Monitored service delivery, project data and client feedback to improve performance.',
      'Managed medical supplies and contraceptives and led community outreach activities.',
      'Maintained financial and administrative records and reported to the national support team.',
    ],
  },
  {
    period: '2016',
    role: 'Medical Doctor',
    organisation: 'MSF-CH, Myanmar',
    logo: 'MSF',
    highlights: [
      'Provided medical care and consultations in primary healthcare and outreach settings.',
      'Supported emergency vaccination campaigns in hard-to-reach areas.',
      'Diagnosed and managed communicable and non-communicable diseases under MSF protocols.',
      'Contributed to data reporting, medical stock management and case documentation.',
    ],
  },
]

export const education = [
  {
    qualification: 'M.B., B.S.',
    institution: 'University of Medicine 2, Yangon',
    year: '2015',
    logo: 'UM2',
  },
  {
    qualification: 'PGDip, International Relations',
    institution: 'Yangon University',
    year: '2018',
    logo: 'YU',
  },
]

export const skillGroups = [
  {
    title: 'Data & analytics',
    items: ['Power BI', 'Python', 'Excel', 'Cognos', 'Dashboards', 'Data visualisation'],
  },
  {
    title: 'Monitoring & evaluation',
    items: [
      'M&E frameworks',
      'Data quality audits',
      'Kobo',
      'Digital data collection',
      'Donor reporting',
    ],
  },
  {
    title: 'Programme & operations',
    items: [
      'Programme management',
      'Implementation',
      'Budget tracking',
      'Supervision',
      'Stakeholder coordination',
    ],
  },
  {
    title: 'Capacity building',
    items: [
      'Training facilitation',
      'Curriculum design',
      'Job aids & guidelines',
      'Mentoring',
      'Clinical training',
    ],
  },
]

const certificate = (id, title, issuer, provider, date, sortDate, file, extra = {}) => ({
  id,
  title,
  issuer,
  provider,
  date,
  sortDate,
  file,
  ...extra,
})

export const certificates = [
  certificate(
    'wq-ads-lab',
    'Applied Data Science Lab',
    'WorldQuant University',
    'WorldQuant',
    'Sep 5, 2026',
    '2026-09-05',
    'Applied Data Science Lab Worldquant University.pdf',
    { focus: 'Applied data science programme' },
  ),
  certificate(
    'dc-power-bi',
    'Data Analyst in Power BI',
    'DataCamp',
    'DataCamp',
    'Oct 21, 2024',
    '2024-10-21',
    'Datacamp_Data Analyst in Power BI.pdf',
    { credential: 'Certificate #533,950', hours: '50 hours', focus: 'Power BI analysis and reporting' },
  ),
  certificate(
    'dc-python',
    'Data Analyst in Python',
    'DataCamp',
    'DataCamp',
    'Sep 25, 2024',
    '2024-09-25',
    'Datacamp_Data Analyst in Python.pdf',
    { credential: 'Certificate #524,144', hours: '36 hours', focus: 'Python for data analysis' },
  ),
  certificate(
    'ibm-python-project',
    'Python Project for Data Science',
    'IBM · Coursera',
    'IBM',
    'Sep 6, 2024',
    '2024-09-06',
    'Coursera_Python Project for Data Science.pdf',
    {
      credential: '8RAKVT28ANEO',
      verifyUrl: 'https://coursera.org/verify/8RAKVT28ANEO',
      focus: 'End-to-end Python data science project',
    },
  ),
  certificate(
    'ibm-python-ds',
    'Python for Data Science & AI: Hands-On Development',
    'IBM · Coursera',
    'IBM',
    'Aug 24, 2024',
    '2024-08-24',
    'Coursera_Python for Data Science & AI- Hands-On Development.pdf',
    {
      credential: '6GDGBLJKYXUR',
      verifyUrl: 'https://coursera.org/verify/6GDGBLJKYXUR',
      focus: 'Hands-on Python, data science and AI',
    },
  ),
  certificate(
    'google-ai',
    'Google AI Essentials',
    'Google · Coursera',
    'Google',
    'Aug 19, 2024',
    '2024-08-19',
    'Coursera_Google AI Essentials.pdf',
    {
      credential: '4497SIXKPU74',
      verifyUrl: 'https://coursera.org/verify/4497SIXKPU74',
      focus: 'Practical AI fundamentals',
    },
  ),
  certificate(
    'ibm-dataviz',
    'Data Visualization and Dashboards with Excel and Cognos',
    'IBM · Coursera',
    'IBM',
    'Jun 24, 2024',
    '2024-06-24',
    'Coursera_Data Visualization and Dashboards with Excel and Cognos.pdf',
    {
      credential: 'RTQZMMLNM37H',
      verifyUrl: 'https://coursera.org/verify/RTQZMMLNM37H',
      focus: 'Visualisation and dashboard design',
    },
  ),
  certificate(
    'ibm-excel',
    'Excel for Data Analysis: Essential Skills & Techniques',
    'IBM · Coursera',
    'IBM',
    'May 27, 2024',
    '2024-05-27',
    'Coursera_Excel for Data Analysis- Essential Skills & Techniques.pdf',
    {
      credential: 'PBXRL2ZDG9L8',
      verifyUrl: 'https://coursera.org/verify/PBXRL2ZDG9L8',
      focus: 'Spreadsheet analysis techniques',
    },
  ),
  certificate(
    'ibm-foundations',
    'Data Analytics Foundations: Turn Data into Insights',
    'IBM · Coursera',
    'IBM',
    'May 24, 2024',
    '2024-05-24',
    'Coursera_Data Analytics Foundations- Turn Data into Insights.pdf',
    {
      credential: 'AX6Y6EA6GZRU',
      verifyUrl: 'https://coursera.org/verify/AX6Y6EA6GZRU',
      focus: 'Foundations of data analytics',
    },
  ),
]

export const certificateProviders = ['All', 'IBM', 'Google', 'DataCamp', 'WorldQuant']

// Some certificates are issued by two brands (for example IBM on Coursera).
export const issuerLogos = (issuer) => issuer.split(' · ')

// Eight projects of the WorldQuant University Applied Data Science Lab.
// Titles follow the published curriculum; descriptions summarise that curriculum.
// Source: https://www.wqu.edu/data-science-lab and the WQU Credly badge criteria.
export const wquSourceUrl = 'https://www.wqu.edu/data-science-lab'

export const wquProjects = [
  {
    number: '01',
    unit: 1,
    title: 'Hands-on Data Science in the Mexican Real Estate Market',
    description:
      'Loaded, cleaned and visualised 21,000 property listings from Mexico City, then used correlation analysis to examine whether price is driven more by size or location.',
    tags: ['Python', 'pandas', 'Correlation', 'Visualisation'],
  },
  {
    number: '02',
    unit: 1,
    title: 'Predicting Housing Prices in Buenos Aires with Linear Regression',
    description:
      'Built linear regression models with scikit-learn to predict apartment prices, using pipelines for imputation and encoding and checking overfitting with Ridge and Lasso regularisation.',
    tags: ['scikit-learn', 'Regression', 'Ridge / Lasso', 'Pipelines'],
  },
  {
    number: '03',
    unit: 1,
    title: 'Time Series Modeling of Air Quality in Nairobi',
    description:
      'Queried air-quality measurements from MongoDB, prepared time-indexed data and built lagged-regression, AR and ARMA forecasts for PM2.5 levels.',
    tags: ['MongoDB', 'pymongo', 'Time series', 'ARMA'],
  },
  {
    number: '04',
    unit: 1,
    title: 'Predicting Earthquake Damage in Nepal with Classification Models',
    description:
      'Queried building-damage records from SQLite, trained logistic regression and decision tree classifiers, and examined bias and evaluation metrics for discrete outcomes.',
    tags: ['SQLite', 'Classification', 'Decision trees', 'Bias'],
  },
  {
    number: '05',
    unit: 2,
    title: 'Random Forests and Gradient Boosting for Bankruptcy Prediction',
    description:
      'Used Random Forest and Gradient Boosting classifiers on corporate bankruptcy records, addressing severe class imbalance with resampling and precision/recall-focused evaluation.',
    tags: ['Ensemble models', 'Imbalanced data', 'Precision / recall'],
  },
  {
    number: '06',
    unit: 2,
    title: 'Unsupervised Learning for Consumer Finance Segmentation',
    description:
      'Segmented consumer finance data with k-means clustering, used PCA to visualise structure and explored interpretability through an interactive Plotly Dash dashboard.',
    tags: ['k-means', 'PCA', 'Plotly Dash', 'Segmentation'],
  },
  {
    number: '07',
    unit: 2,
    title: 'Experimentation and Decision-Making with WQU Applicant Data',
    description:
      'Built ETL pipelines over admissions data in MongoDB, tested the enrolment hypothesis with chi-square statistics and communicated results through an interactive data application.',
    tags: ['ETL', 'Chi-square', 'MongoDB', 'Experimentation'],
  },
  {
    number: '08',
    unit: 2,
    title: 'Financial Volatility Modelling and End-to-End Deployment',
    description:
      'Capstone project: modelled market volatility with GARCH using test-driven development, packaged reproducible code and served model predictions through an API.',
    tags: ['GARCH', 'Test-driven development', 'API', 'Deployment'],
  },
]

// Keep `&` literal in the path: some static servers do not decode `%26` in filenames.
export const certificateUrl = (file) =>
  `${base}certificates/${encodeURIComponent(file).replace(/%26/g, '&')}`
