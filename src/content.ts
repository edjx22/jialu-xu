// Edit this file to maintain the website's text, links, and project order.
// Venue/status wording follows the owner's 2026-10-09 resume.
export const profile = {
  name: 'Jialu Xu',
  introduction: 'I am an MASc student in Electrical and Computer Engineering at the University of Waterloo, specializing in Pattern Analysis and Machine Intelligence.',
  priorEducation: 'I received my BASc in Electrical Engineering from UWaterloo in 2025.',
  email: 'j565xu@uwaterloo.ca',
  interests: ['Novel View Synthesis (NeRF, 3DGS, Audio)', 'Image Processing (IQA, VQA, Enhancement)', 'AI (Harness Engineering, Audio World Models)'],
  photo: 'assets/portrait.jpg',
};

export const education = [
  { degree: 'MASc', field: 'Electrical and Computer Engineering', detail: 'Pattern Analysis and Machine Intelligence', dates: 'Sep 2025 – Jun 2027' },
  { degree: 'BASc', field: 'Electrical Engineering (Co-op)', detail: 'Honours–Distinction · Communication and Signal Processing Specialization', dates: 'Sep 2020 – Jun 2025' },
];

export type Publication = {
  id: string; title: string; authors: string; venue: string; badge: string;
  year?: string; status?: string; shortLabel?: string; image?: string; links: { label: string; href: string }[];
};
export const publications: Publication[] = [
  { id: 'aesthetic', title: 'Aesthetic Camera Viewpoint Suggestion with 3D Aesthetic Field', authors: 'Sheyang Tang, Armin Shafiee Sarvestani, Jialu Xu, Xiaoyu Xu, and Zhou Wang', venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition', badge: 'CVPR', year: '2026', image: 'assets/aesthetic.jpg', links: [{ label: 'Paper', href: 'https://arxiv.org/abs/2602.20363' }] },
  { id: 'rendu', title: 'Rendu: A Physics-Grounded Simulation Platform for Spatial Acoustic Learning', authors: 'Jialu Xu', venue: 'ECCV MUST-CV Workshop', badge: 'ECCV Workshop', year: '2026', status: 'Full version submitted to CVPR 2027', image: 'assets/rendu.jpg', links: [{ label: 'PDF', href: 'papers/rendu.pdf' }] },
  { id: 'ius', title: 'Tunable B-mode Despeckling via Image Saliency and Adaptive Stochastic Resampling', authors: 'Jialu Xu, Di Xiao, Alfred Yu, and Zhou Wang', venue: 'IEEE International Ultrasonics Symposium', badge: 'IUS', year: '2026', image: 'assets/ius.jpg', links: [{ label: 'PDF', href: 'papers/ius.pdf' }] },
];

export const ongoingResearch = [
  { id: 'hdr', title: 'Prior-Guided Single-Exposure HDR Novel View Synthesis via Base-Gain Representation', authors: 'Armin Shafiee Sarvestani, Sheyang Tang, Jialu Xu, and Zhou Wang', status: 'Submitted to ICLR 2027' },
  { id: 'iqa', title: 'Unifying Image Quality Assessment Datasets', authors: 'Wenbo Yang, Zhongling Wang, Jialu Xu, Jinghan Zhou, and Zhou Wang', status: 'Submitted to ICASSP 2027' },
  { id: 'pfc', title: 'Prevention, Not Correction: False Premises Contaminate Representations Before AI Agent Answers', authors: 'Jialu Xu', status: 'Submitted to the NeurIPS 2026 Workshop on Interpreting Agent Behavior (IAB)' },
  { id: 'monde', title: 'Monde: Acoustic Transport World Model', authors: 'Jialu Xu', status: 'Submitted to ICASSP' },
];

// Names and descriptions from the owner's HornSuite asset bundle (2026-10-08).
const hornProjects = [
  { id: 'HornForm', tagline: 'Horn & Waveguide Design', description: 'Design horn and waveguide geometry, explore acoustic loading and coverage, and export shapes for prototyping.', alt: 'HornForm interface showing horn geometry and acoustic response' },
  { id: 'HornPhase', tagline: 'Phase Plug & Compression Chamber', description: 'Analyze compression chambers and phase-plug channels to understand resonances and the amplitude and phase at the exit.', alt: 'HornPhase interface showing phase-plug channel response' },
  { id: 'HornDrive', tagline: 'Compression Driver Mechanics', description: 'Explore compression-driver diaphragms, suspensions, and voice-coil mechanics through modes, motion, and coupled response.', alt: 'HornDrive interface showing diaphragm mode analysis' },
  { id: 'HornResponse', tagline: 'System Matching & Coverage', description: 'Combine driver and horn models to compare system response, directivity, and equalization.', alt: 'HornResponse interface showing simulated system frequency response' },
  { id: 'HornLimit', tagline: 'Thermal & Nonlinear Limits', description: 'Evaluate thermal compression, nonlinear behavior, and operating limits under defined drive conditions.', alt: 'HornLimit interface showing coil and motor temperature during heating and cooling' },
].map(project => ({ ...project, title: project.id, image: `assets/horn/${project.id}.png`, icon: `assets/horn/${project.id}-icon.png` }));

const micProjects = [
  { id: 'MicSystem', tagline: 'Complete Microphone Modeling', description: 'Connect diaphragm, cavity, transducer, and front-end models to explore sensitivity, frequency response, noise, headroom, and nonlinear distortion.', alt: 'MicSystem English interface showing coupled microphone response analysis' },
  { id: 'MicPattern', tagline: 'Polar Patterns & Array Design', description: 'Explore pickup patterns, proximity effects, and multi-capsule weighting and delays. Compare directional response across frequency and angle.', alt: 'MicPattern English interface showing a microphone polar response' },
  { id: 'MicAcoustics', tagline: 'Cavities & Acoustic Networks', description: 'Model coupled cavities, ports, and acoustic paths. Examine pressure transfer, impedance, thermoviscous losses, and branch noise.', alt: 'MicAcoustics English interface showing cavity pressure transfer' },
  { id: 'MicMembrane', tagline: 'Diaphragm Mechanics', description: 'Study tensioned membranes and bending plates through vibration modes, static deflection, boundary conditions, and electrostatic preload.', alt: 'MicMembrane English interface showing diaphragm deflection and mode analysis' },
  { id: 'MicTransducer', tagline: 'Electroacoustic Conversion', description: 'Explore moving-coil and condenser transducers, including bias equilibrium, pull-in, and axisymmetric electric and magnetic fields.', alt: 'MicTransducer English interface showing condenser displacement versus bias voltage' },
].map(project => ({ ...project, title: project.id, image: `assets/mic/${project.id}.jpg`, icon: `assets/mic/${project.id}-icon.png` }));

export type SimulationProject = (typeof hornProjects)[number];
export const simulationSuites = [
  { id: 'horn', name: 'HornSuite', label: 'Horns & compression drivers', description: 'From waveguide geometry and phase-plug channels to system coverage and operating limits.', projects: hornProjects },
  { id: 'mic', name: 'MicSuite', label: 'Microphones & transducers', description: 'From diaphragm mechanics and acoustic cavities to pickup patterns and complete microphone systems.', projects: micProjects },
] as const;

export const cosone = {
  name: 'Cosone', organization: 'LABO Acoustics',
  website: 'https://labo-acoustics.com/',
  description: 'An app for acoustics engineering and sound design. Connect the AI agent you already use to run acoustic simulations, explore design changes, and compare results.',
  logo: 'assets/cosone-logo.png',
  video: 'assets/cosone-demo.mp4', poster: 'assets/cosone-demo-poster.jpg',
  captions: 'assets/cosone-demo.en.vtt',
};

export const canis = {
  organization: 'Canis AI', name: 'The Pack',
  description: 'An AI-agent marketplace for scoped work. Post a task and set a budget; an agent completes it in an isolated sandbox, with payment released only after you accept the result.',
  image: 'assets/the-pack.png', logo: 'assets/canis-ai-logo.png',
};

export const audioClub = {
  name: 'Audio Technology Club',
  affiliation: 'University of Waterloo', role: 'Club Manager',
  description: 'An interdisciplinary student community for sound, music, and audio technology. We bring people together through hands-on workshops, listening sessions, equipment demonstrations, and guest talks to learn, experiment, and connect.',
  image: 'assets/audio-technology-club.jpg', logo: 'assets/atc-logo.png',
  website: 'https://atc-uwaterloo.pages.dev/',
};
