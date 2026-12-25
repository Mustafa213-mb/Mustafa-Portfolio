import northfoldPreview from '../assets/Northfold.mp4.mp4'
import deadpoolPreview from '../assets/Deadpool.mp4.mp4'
import globalTrustImage from '../assets/GTIS.png'
import cyberfictionImage from '../assets/Cyberfiction.png'
import f1Image from '../assets/F1.png'
import ticTacToeImage from '../assets/TicTacToe.png'

export const projectsSection = {
  index: '04',
  kicker: 'Projects',
  title: 'Built for the interface and the systems behind it.',
  intro:
    'A collection of frontend interfaces, motion experiments, dashboards, and integration projects.',
}

export const projects = [
  {
    id: 'northfold-studio',
    number: '01',
    title: 'Northfold Studio',
    summary:
      'A creative agency webpage featuring a GSAP-powered loader, custom cursor, interactive hover image previews, and smooth scrolling animations.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    github: 'https://github.com/Mustafa213-mb/Northfold-Studio',
    live: 'https://mustafa213-mb.github.io/Northfold-Studio/',
    video: northfoldPreview,
    image: '',
    visual: 'arcs',
    size: 'large',
  },
  {
    id: 'deadpool-3',
    number: '02',
    title: 'Deadpool 3 Landing Page',
    summary:
      'An immersive landing page built using HTML, CSS, and JavaScript, featuring GSAP animations and Locomotive Scroll for smooth scrolling interactions.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Locomotive Scroll'],
    github: 'https://github.com/Mustafa213-mb/Deadpool-3',
    live: 'https://mustafa213-mb.github.io/Deadpool-3/',
    video: deadpoolPreview,
    image: '',
    visual: 'lanes',
    size: 'small',
  },
  {
    id: 'order-tracker',
    number: '03',
    title: 'Order Tracker',
    summary:
      'An order management dashboard featuring a responsive JavaScript frontend and a MuleSoft (Mule 4) REST API powered by DataWeave.',
    stack: ['JavaScript', 'MuleSoft', 'Mule 4', 'DataWeave', 'REST API'],
    github: 'https://github.com/Mustafa213-mb/order-tracker',
    image: '',
    visual: 'arcs',
    size: 'small',
  },
  {
    id: 'global-trust',
    number: '04',
    title: 'Global Trust IT Services Website',
    summary:
      'Built and launched a responsive IT company website using GoDaddy Airo AI Builder, with AI-generated content refined manually for branding and SEO, then published on GoDaddy hosting with a custom domain.',
    stack: ['GoDaddy Airo', 'Generative AI', 'SEO', 'Responsive Web Design'],
    live: 'https://globaltrustitservices.in',
    image: globalTrustImage,
    visual: 'type',
    size: 'large',
  },
]

export const miniProjects = [
  {
    title: 'Cyberfiction Scroll Animation',
    live: 'https://mustafa213-mb.github.io/cyberfiction-scroll-animation/',
    image: cyberfictionImage,
  },
  {
    title: 'F1 Landing Page',
    live: 'https://mustafa213-mb.github.io/f1-landing-page/',
    image: f1Image,
  },
  {
    title: 'Tic-Tac-Toe',
    live: 'https://mustafa213-mb.github.io/Tic-Tac-Toe/',
    image: ticTacToeImage,
  },
]
