const youtube = (query) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

const search = (query) => `https://www.google.com/search?q=${encodeURIComponent(query)}`;

const site = (title, url) => ({ title, url });

const videoOverrides = {
  Excel: [
    { title: 'Microsoft Excel Full Course (2.5 hrs)', url: 'https://www.youtube.com/watch?v=Vl0H-qTclOg' },
    { title: 'Top Excel Formulas and Functions (75 min)', url: 'https://www.youtube.com/watch?v=O3m9m6Ie4gY' },
  ],
  Python: [
    { title: 'Python for Data Science (17 hrs)', url: 'https://www.youtube.com/watch?v=CMEWVn1uZpQ' },
  ],
  SQL: [
    { title: 'SQL Tutorial: Full Database Course (4 hrs)', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' },
    { title: 'MySQL Database: Full Course (2 hrs)', url: 'https://www.youtube.com/watch?v=ER8oKX5myE0' },
  ],
  'Advanced SQL': [
    { title: 'SQL for Analytics, incl. window functions (11 hrs)', url: 'https://www.youtube.com/watch?v=mXW7JHJM34k' },
  ],
  Statistics: [
    { title: 'StatQuest: Statistics Fundamentals (search)', url: 'https://www.youtube.com/results?search_query=StatQuest+Statistics+Fundamentals' },
  ],
  'Hypothesis Testing': [
    { title: 'StatQuest: Hypothesis Testing and p-values (search)', url: 'https://www.youtube.com/results?search_query=StatQuest+hypothesis+testing+null+hypothesis+p-values' },
  ],
  Pandas: [
    { title: 'Pandas and Python for Data Analysis (5 hrs)', url: 'https://www.youtube.com/watch?v=gtjxAH8uaP0' },
  ],
  'Data Cleaning': [
    { title: 'Pandas course: data cleaning projects (5 hrs)', url: 'https://www.youtube.com/watch?v=gtjxAH8uaP0' },
  ],
};

const queries = {
  Statistics: 'statistics for data analysis',
  'BI Tools': 'Power BI tutorial',
  'Data Cleaning': 'data cleaning pandas',
  'Portfolio Project': 'data analyst portfolio project',
  Git: 'Git and GitHub',
  'DOM & Events': 'JavaScript DOM and events',
  'Responsive Design': 'responsive web design',
  Accessibility: 'web accessibility',
  'State Management': 'React state management',
  'APIs & Fetch': 'JavaScript fetch API',
  Testing: 'JavaScript testing',
  Performance: 'web performance optimization',
  Deployment: 'deploy a frontend website',
  'Design Principles': 'UI UX design principles',
  'Color & Typography': 'color theory and typography for UI',
  'User Research': 'UX user research',
  'Personas & Journeys': 'UX personas and user journey',
  'Information Architecture': 'UX information architecture',
  Wireframing: 'UX wireframing',
  Prototyping: 'Figma prototyping',
  'Design Handoff': 'Figma developer handoff',
  'Portfolio Case Study': 'UX case study portfolio',
  'NumPy & Pandas': 'NumPy and Pandas',
  'Data Preprocessing': 'data preprocessing machine learning',
  'Model Evaluation': 'machine learning model evaluation',
  NLP: 'natural language processing',
  'Model Deployment': 'deploy machine learning model',
  'MLOps Basics': 'MLOps',
  'ML Portfolio Project': 'machine learning portfolio project',
};

const websites = {
  Excel: [
    site('Microsoft Excel help', 'https://support.microsoft.com/en-us/excel'),
    site('W3Schools Excel', 'https://www.w3schools.com/excel/'),
  ],
  Python: [
    site('Official Python tutorial', 'https://docs.python.org/3/tutorial/'),
    site('Kaggle Learn: Python', 'https://www.kaggle.com/learn/python'),
  ],
  SQL: [
    site('SQLBolt', 'https://sqlbolt.com'),
    site('Kaggle Learn: Intro to SQL', 'https://www.kaggle.com/learn/intro-to-sql'),
  ],
  'Advanced SQL': [
    site('Kaggle Learn: Advanced SQL', 'https://www.kaggle.com/learn/advanced-sql'),
    site('Mode SQL Tutorial', 'https://mode.com/sql-tutorial'),
  ],
  Statistics: [
    site('Khan Academy: Statistics', 'https://www.khanacademy.org/math/statistics-probability'),
    site('W3Schools Statistics', 'https://www.w3schools.com/statistics/'),
  ],
  'Hypothesis Testing': [
    site('Khan Academy: Statistics', 'https://www.khanacademy.org/math/statistics-probability'),
  ],
  'Exploratory Data Analysis': [
    site('Python Data Science Handbook', 'https://jakevdp.github.io/PythonDataScienceHandbook/'),
    site('Kaggle Learn', 'https://www.kaggle.com/learn'),
  ],
  Pandas: [
    site('pandas: Getting started', 'https://pandas.pydata.org/docs/getting_started/'),
    site('Kaggle Learn: Pandas', 'https://www.kaggle.com/learn/pandas'),
  ],
  'Data Cleaning': [site('Kaggle Learn: Data Cleaning', 'https://www.kaggle.com/learn/data-cleaning')],
  'Data Visualization': [
    site('Kaggle Learn: Data Visualization', 'https://www.kaggle.com/learn/data-visualization'),
    site('From Data to Viz', 'https://www.data-to-viz.com'),
  ],
  'BI Tools': [
    site('Microsoft Learn: Power BI', 'https://learn.microsoft.com/en-us/training/powerbi/'),
    site('Tableau training', 'https://www.tableau.com/learn/training'),
  ],
  'Data Storytelling': [site('Storytelling with Data', 'https://www.storytellingwithdata.com/blog')],
  'A/B Testing': [site("Evan Miller's A/B testing tools", 'https://www.evanmiller.org/ab-testing/')],
  'Portfolio Project': [
    site('Kaggle Datasets', 'https://www.kaggle.com/datasets'),
    site('Google Dataset Search', 'https://datasetsearch.research.google.com'),
  ],

  HTML: [
    site('MDN: HTML', 'https://developer.mozilla.org/en-US/docs/Web/HTML'),
    site('W3Schools HTML', 'https://www.w3schools.com/html/'),
  ],
  CSS: [
    site('MDN: CSS', 'https://developer.mozilla.org/en-US/docs/Web/CSS'),
    site('web.dev: Learn CSS', 'https://web.dev/learn/css'),
  ],
  Git: [
    site('Pro Git book', 'https://git-scm.com/book/en/v2'),
    site('W3Schools Git', 'https://www.w3schools.com/git/'),
  ],
  JavaScript: [
    site('MDN: JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'),
    site('javascript.info', 'https://javascript.info'),
  ],
  'DOM & Events': [
    site('javascript.info: Document', 'https://javascript.info/document'),
    site('MDN: DOM', 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model'),
  ],
  'Responsive Design': [
    site('web.dev: Learn Design', 'https://web.dev/learn/design'),
    site('Flexbox Froggy', 'https://flexboxfroggy.com'),
    site('CSS Grid Garden', 'https://cssgridgarden.com'),
  ],
  Accessibility: [
    site('web.dev: Learn Accessibility', 'https://web.dev/learn/accessibility'),
    site('W3C: Accessibility intro', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/'),
  ],
  React: [site('React: Learn', 'https://react.dev/learn')],
  'State Management': [
    site('React: Managing state', 'https://react.dev/learn/managing-state'),
    site('React: Reducer and context', 'https://react.dev/learn/scaling-up-with-reducer-and-context'),
  ],
  'APIs & Fetch': [
    site('MDN: Using Fetch', 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch'),
    site('javascript.info: Fetch', 'https://javascript.info/fetch'),
  ],
  TypeScript: [site('TypeScript handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html')],
  Testing: [
    site('Vitest guide', 'https://vitest.dev/guide/'),
    site('Jest docs', 'https://jestjs.io/docs/getting-started'),
  ],
  Performance: [site('web.dev: Learn Performance', 'https://web.dev/learn/performance')],
  Deployment: [
    site('Vercel docs', 'https://vercel.com/docs'),
    site('Netlify docs', 'https://docs.netlify.com'),
  ],

  'Design Principles': [
    site('Laws of UX', 'https://lawsofux.com'),
    site('Nielsen Norman Group', 'https://www.nngroup.com/articles/'),
  ],
  'Color & Typography': [
    site('Material Design: Color', 'https://m3.material.io/styles/color/overview'),
    site('Google Fonts Knowledge', 'https://fonts.google.com/knowledge'),
  ],
  'User Research': [
    site('Nielsen Norman Group', 'https://www.nngroup.com/articles/'),
    site('Interaction Design Foundation', 'https://www.interaction-design.org/literature'),
  ],
  'Personas & Journeys': [
    site('Nielsen Norman Group', 'https://www.nngroup.com/articles/'),
    site('Interaction Design Foundation', 'https://www.interaction-design.org/literature'),
  ],
  'Information Architecture': [
    site('Interaction Design Foundation', 'https://www.interaction-design.org/literature'),
    site('Nielsen Norman Group', 'https://www.nngroup.com/articles/'),
  ],
  Wireframing: [
    site('Figma Learn', 'https://help.figma.com/hc/en-us'),
    site('Nielsen Norman Group', 'https://www.nngroup.com/articles/'),
  ],
  Figma: [site('Figma Learn', 'https://help.figma.com/hc/en-us')],
  'UI Design': [
    site('Material Design 3', 'https://m3.material.io'),
    site('Apple Human Interface Guidelines', 'https://developer.apple.com/design/human-interface-guidelines'),
  ],
  'Design Systems': [
    site('Material Design 3', 'https://m3.material.io'),
    site('Apple Human Interface Guidelines', 'https://developer.apple.com/design/human-interface-guidelines'),
  ],
  Prototyping: [site('Figma Learn', 'https://help.figma.com/hc/en-us')],
  'Usability Testing': [site('Nielsen Norman Group', 'https://www.nngroup.com/articles/')],
  'Design Handoff': [site('Figma Learn', 'https://help.figma.com/hc/en-us')],
  'Portfolio Case Study': [site('Behance', 'https://www.behance.net'), site('Dribbble', 'https://dribbble.com')],

  'Math for ML': [
    site('Khan Academy: Linear algebra', 'https://www.khanacademy.org/math/linear-algebra'),
    site('3Blue1Brown: Linear algebra', 'https://www.3blue1brown.com/topics/linear-algebra'),
  ],
  'NumPy & Pandas': [
    site('NumPy: Learn', 'https://numpy.org/learn/'),
    site('pandas: Getting started', 'https://pandas.pydata.org/docs/getting_started/'),
  ],
  'Data Preprocessing': [
    site('scikit-learn: Preprocessing', 'https://scikit-learn.org/stable/modules/preprocessing.html'),
    site('Kaggle Learn: Feature Engineering', 'https://www.kaggle.com/learn/feature-engineering'),
  ],
  'Supervised Learning': [
    site('Google ML Crash Course', 'https://developers.google.com/machine-learning/crash-course'),
    site('Kaggle Learn: Intro to ML', 'https://www.kaggle.com/learn/intro-to-machine-learning'),
  ],
  'scikit-learn': [
    site('scikit-learn user guide', 'https://scikit-learn.org/stable/user_guide.html'),
    site('scikit-learn tutorials', 'https://scikit-learn.org/stable/tutorial/index.html'),
  ],
  'Model Evaluation': [
    site('scikit-learn: Model evaluation', 'https://scikit-learn.org/stable/modules/model_evaluation.html'),
    site('Kaggle Learn: Intermediate ML', 'https://www.kaggle.com/learn/intermediate-machine-learning'),
  ],
  'Neural Networks': [
    site('Kaggle Learn: Intro to Deep Learning', 'https://www.kaggle.com/learn/intro-to-deep-learning'),
    site('3Blue1Brown: Neural networks', 'https://www.3blue1brown.com/topics/neural-networks'),
  ],
  PyTorch: [site('PyTorch tutorials', 'https://pytorch.org/tutorials/')],
  NLP: [
    site('Hugging Face NLP course', 'https://huggingface.co/learn/nlp-course'),
    site('Kaggle Learn: NLP', 'https://www.kaggle.com/learn/natural-language-processing'),
  ],
  'Computer Vision': [
    site('Kaggle Learn: Computer Vision', 'https://www.kaggle.com/learn/computer-vision'),
    site('Hugging Face CV course', 'https://huggingface.co/learn/computer-vision-course'),
  ],
  'Model Deployment': [
    site('FastAPI tutorial', 'https://fastapi.tiangolo.com/tutorial/'),
    site('Hugging Face Spaces', 'https://huggingface.co/docs/hub/spaces'),
  ],
  'MLOps Basics': [site('ml-ops.org', 'https://ml-ops.org'), site('Made With ML', 'https://madewithml.com')],
  'ML Portfolio Project': [
    site('Kaggle Competitions', 'https://www.kaggle.com/competitions'),
    site('Kaggle Datasets', 'https://www.kaggle.com/datasets'),
  ],
};

export function getResources(skill) {
  const topic = queries[skill.name] ?? skill.name;

  const generated = [
    { title: 'Beginner tutorial', url: youtube(`${topic} tutorial for beginners`) },
    { title: 'Full course', url: youtube(`${topic} full course`) },
    { title: 'Hands-on project', url: youtube(`${topic} project walkthrough`) },
  ];

  const picked = videoOverrides[skill.name] ?? [];
  const videos = [...picked, ...generated].slice(0, Math.max(3, picked.length));

  const links = websites[skill.name] ?? [site('Beginner guides', search(`${skill.name} beginner guide`))];

  return { videos, websites: links };
}