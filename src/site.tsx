import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AtSign, Braces, Check, ChevronDown, Code2, Cpu, Database, Download, GitBranch, GitFork, GraduationCap, Grid2X2, Layers3, Link, List, Mail, MapPin, Maximize2, Menu, Minimize2, Phone, Search, Send, SlidersHorizontal, Sparkles, Star, Terminal, X, ZoomIn, ZoomOut } from 'lucide-react';

const resume = {
  name: 'Gadde Kushiram', role: 'Software Engineer · AI & Backend Development', location: 'Hyderabad, Telangana, India',
  email: 'kushiram1245@gmail.com', phone: '+91 9515971972',
  linkedin: 'https://www.linkedin.com/in/kushiram-gadde', github: 'https://github.com/11U19H9R1M',
  leetcode: 'https://leetcode.com/u/kushiram1245/',
  education: { school: 'MLR Institute of Technology', degree: 'B.Tech · Electronics and Communication Engineering', year: '2022 — 2026', cgpa: '7.96 / 10' },
  skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JWT', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'React', 'Node.js', 'Express.js', 'FastAPI', 'Docker', 'Git', 'Maven', 'Computer Vision', 'YOLO', 'OpenCV', 'Machine Learning', 'Deep Learning', 'CNN', 'Tailwind CSS', 'MATLAB', 'NumPy', 'Ultralytics'],
};

const projects = [
  { slug:'candihire', category:'software', repo:'CandiHire-App/CandiHire.Server', name: 'CandiHire', sub: 'AI-Powered Interview & Job Search Platform', type: 'PROFESSIONAL EXPERIENCE', color: 'lilac', mark: '01', tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Spring Security', 'JWT', 'REST APIs'], description: 'Backend Developer Intern · Jul 2026–Present. Contributed to candidate, resume, job search, interview, and assessment workflows. Designed 20+ REST endpoints, implemented JWT and role-based security, and worked with layered / Hexagonal Architecture, PostgreSQL, Spring Data JPA, and Redis.', visual: 'career' },
  { slug:'multi-agent-uav', category:'ai', repo:'rescue-pathfinder-dashboard', name: 'Multi-Agent UAV System', sub: 'for Search & Rescue', type: 'AI & SOFTWARE ENGINEERING', color: 'coral', mark: '02', tags: ['Python', 'YOLO', 'CNN', 'OpenCV', 'FastAPI', 'ROS/ROS2', 'LoRa Mesh'], description: 'An AI-assisted search-and-rescue system combining computer vision, UAV monitoring, and mission coordination. YOLO-based detection and CNN workflows identify people in visual and thermal images. A monitoring dashboard brings telemetry, mission details, detection events, status updates, and live video into one view.', visual: 'rescue' },
    { slug:'timevault', category:'software', name: 'TimeVault', sub: 'Secure College LMS Platform', type: 'FULL-STACK PROJECT · 2025', color: 'mint', mark: '03', tags: ['React', 'Java', 'Spring Boot', 'MySQL', 'JWT', 'REST APIs', 'Tailwind CSS'], description: 'A college learning management platform for student and faculty workflows, assignment submissions, and academic information. Spring Boot REST APIs and JWT authentication support user and assignment management, with MySQL persistence and responsive React and Tailwind dashboards.', visual: 'student' },
  { slug:'healthsync', category:'software', name: 'HealthSync', sub: 'Smart Hospital Management System', type: 'FULL-STACK PROJECT · 2026', color: 'blue', mark: '04', tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'], description: 'A full-stack hospital management application for patient, doctor, and appointment workflows, with backend APIs, MongoDB data management, and connected responsive frontend components.', visual: 'pdf' },
  { slug:'radar-target-detection', category:'experiments', name: 'Basic Radar Target Detection', sub: 'Simulation', type: 'SIGNAL PROCESSING · 2025', color: 'sand', mark: '05', tags: ['MATLAB', 'Python', 'NumPy', 'FFT', 'Signal Processing'], description: 'A radar simulation studying transmitted and echo signals, estimating target range through signal timing, and examining frequency-domain characteristics with Fast Fourier Transform analysis.', visual: 'voice' },
  { slug:'student-success-copilot', category:'ai', name: 'AI Student Success Copilot', type: 'AI & INTELLIGENT SYSTEMS', color: 'mint', mark: '06', tags: ['Academic assistance', 'Student support'], description: 'An academic-assistant concept focused on helping students navigate learning and study tasks. The public project summary identifies the concept; implementation details are intentionally left to the repository.', visual: 'student' },
  { slug:'seismic-aura', category:'ai', name: 'Seismic Aura', sub: 'Voice Agent', type: 'AI & INTELLIGENT SYSTEMS', color: 'sand', mark: '07', tags: ['Voice interface', 'AI assistant'], description: 'A voice-agent project shared for the portfolio. This page presents the project title and a visual preview; detailed implementation notes will be added when the project README is available.', visual: 'voice' },
  { slug:'rescue-pathfinder', category:'ai', repo:'rescue-pathfinder-dashboard', name: 'Rescue Pathfinder', type: 'AI & COMPUTER VISION', color: 'coral', mark: '08', tags: ['YOLOv9-E', 'Image processing', 'Drone telemetry', 'Live video'], description: 'A computer-vision and drone-monitoring concept for person detection and disaster-response assistance. The project summary describes YOLOv9-E person detection, image processing, drone telemetry visualization, real-time video streaming, and a rescue-monitoring dashboard.', visual: 'rescue' },
  { slug:'voice-pdf-magic', category:'software', repo:'voice-pdf-magic', name: 'Voice PDF Magic', sub: 'Voice-Controlled PDF Editor', type: 'FULL-STACK PROJECT · 2026', color: 'blue', mark: '09', tags: ['React.js', 'JavaScript', 'Web Speech API', 'PDF.js', 'HTML', 'CSS'], description: 'A voice-controlled PDF editor that uses speech recognition to turn spoken commands into document actions. PDF.js handles document viewing and manipulation, with commands for navigation, text selection, and editing to support hands-free use.', visual: 'pdf' },
];

const timeline = [
  { date: '2019 — 2021', title: 'Intermediate', subtitle: 'Narayana Junior College · Hyderabad', text: 'Completed intermediate studies with 85.44%.', side: 'left', icon: '⌘' },
  { date: '2022 — 2026', title: 'B.Tech · Electronics & Communication', subtitle: 'MLR Institute of Technology · CGPA 7.96 / 10', text: 'Developed engineering foundations alongside work in backend development, AI applications, computer vision, and data-driven systems.', side: 'right', icon: '↗' },
  { date: 'JAN — JUL 2026', title: 'Full-Stack Developer Intern', subtitle: 'Doctoo · Smart Healthcare Queue Management Platform', text: 'Built healthcare platform features for patient registration, appointment booking, and receptionist workflows. Developed responsive patient and receptionist dashboards, Spring Boot APIs, MySQL persistence, and React components; handled validation, exception handling, and integration testing.', side: 'left', icon: '✚' },
  { date: 'JUL 2026 — PRESENT', title: 'Backend Developer Intern', subtitle: 'CandiHire · AI-Powered Interview & Job Search Platform', text: 'Contributed to candidate, resume, job search, interview, and assessment workflows. Designed 20+ REST endpoints and implemented JWT authentication, role-based authorization, layered architecture, PostgreSQL, Spring Data JPA, and Redis caching.', side: 'right', icon: '✳' },
];

const groups = [
  { title: 'Backend & systems', note: '01 / ENGINEERING', span: 'large', skills: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JWT', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Node.js', 'Express.js', 'FastAPI'] },
  { title: 'AI & computer vision', note: '02 / INTELLIGENCE', skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'CNN', 'YOLO', 'OpenCV', 'Object Detection', 'Image Processing'] },
  { title: 'Frontend', note: '03 / INTERFACE', skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Tools & engineering', note: '04 / TOOLKIT', skills: ['Git', 'GitHub', 'Maven', 'Docker', 'Linux', 'MATLAB', 'NumPy', 'Ultralytics', 'ROS/ROS2'] },
];

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [.2, .7, .2, 1] } } } as const;
const easeReveal = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: .1 } } } as const;

function Reveal({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.div id={id} className={className} variants={fade} initial={reduceMotion ? false : 'hidden'} whileInView={reduceMotion ? undefined : 'visible'} viewport={{ once: true, amount: .1 }}>{children}</motion.div>;
}
function Kicker({ children }: { children: React.ReactNode }) { return <div className="kicker"><span className="kicker-line" />{children}</div>; }
function Github({ size = 20 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9A11.1 11.1 0 0 0 8.49 22.53c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .17.67 2.1 3.44 1.51.1-.72.4-1.22.71-1.5-2.48-.28-5.08-1.25-5.08-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.7 10.7 0 0 1 5.57 0c2.12-1.44 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.24-5.09 5.52.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>; }
function Linkedin({ size = 20 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.35H4.97V9.4h2.96v8.95ZM6.45 8.18a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02 3.42Zm11.9 10.17h-2.95V14c0-1.04-.02-2.38-1.45-2.38-1.45 0-1.67 1.13-1.67 2.3v4.24H9.32V9.4h2.84v1.22h.04a3.1 3.1 0 0 1 2.79-1.53c2.99 0 3.54 1.97 3.54 4.54v4.72Z"/></svg>; }
/* From Uiverse.io by alshahwan - https://uiverse.io/alshahwan/sour-baboon-86
 * MIT License, Copyright (c) alshahwan (Mohammad Alshahwan)
 */
function UiverseFollowLink({ href, network }: { href: string; network: 'LinkedIn' | 'GitHub' }) {
  return <a className={`uiverse-follow-button uiverse-follow-${network.toLowerCase()}`} href={href} target="_blank" rel="noreferrer" aria-label={`Follow Kushiram on ${network}`}><p>Follow me</p>{network === 'LinkedIn' ? <Linkedin size={17}/> : <Github size={17}/>}</a>;
}
/* From Uiverse.io by dexter-st - https://uiverse.io/dexter-st/wicked-elephant-4
 * MIT License, Copyright (c) dexter-st
 */
function shouldShowWelcome() {
  try {
    return !window.sessionStorage.getItem('kushiram-welcome-shown');
  } catch { /* Show the welcome even when browser storage is unavailable. */ }
  return true;
}
function WelcomeLoader({ visible, onSkip }: { visible: boolean; onSkip: () => void }) {
  return <section className={`welcome-loader-overlay${visible ? ' is-visible' : ''}`} aria-label="Welcome to Kushiram’s portfolio" aria-live="polite" aria-hidden={!visible}>
    <button className="welcome-loader-skip" onClick={onSkip} tabIndex={visible ? 0 : -1}>Skip intro <ArrowUpRight size={14}/></button>
    <div className="welcome-loader-content"><span className="welcome-loader-kicker"><i/> SOFTWARE ENGINEER · AI ENGINEER</span><p className="welcome-loader-hello">Hello, this is</p><h1>Gadde Kushiram<span>.</span></h1><p className="welcome-loader-caption">Welcome to my portfolio</p><div className="intro-loader-wrapper" aria-hidden="true">{'WELCOME'.split('').map((letter,index)=><span className="intro-loader-letter" key={`${letter}-${index}`}>{letter}</span>)}<div className="intro-loader-scan"/></div><span className="welcome-loader-foot">A LITTLE CURIOSITY GOES A LONG WAY</span></div>
  </section>;
}
function Heading({ eyebrow, title, copy, id }: { eyebrow: string; title: React.ReactNode; copy?: string; id?: string }) {
  return <Reveal className="section-head" id={id}><Kicker>{eyebrow}</Kicker><h2>{title}</h2>{copy && <p>{copy}</p>}</Reveal>;
}
function Button({ children, href, secondary = false }: { children: React.ReactNode; href: string; secondary?: boolean }) {
  return <a className={`button ${secondary ? 'button-secondary' : ''}`} href={href}>{children}<ArrowUpRight size={14} /></a>;
}
function Orb({ className = '' }: { className?: string }) { return <div className={`portrait-orb ${className}`} role="img" aria-label="Portrait of Gadde Kushiram, surrounded by technology badges"><div className="portrait-halo" /><div className="portrait-core"><img src="/kushiram-portrait.png" alt="" /></div><span className="orbit orbit-one" /><span className="orbit orbit-two" /><i className="orbit-dot dot-one" /><i className="orbit-dot dot-two" /><i className="orbit-dot dot-three" /><div className="orb-tag tag-java"><span /> Java</div><div className="orb-tag tag-vision">Computer vision</div><div className="orb-tag tag-agents">✳ &nbsp; YOLO</div><div className="orb-tag tag-systems">Spring Boot</div><div className="orb-tag tag-postgres"><Database size={13}/> PostgreSQL</div><div className="orb-tag tag-react"><Braces size={13}/> React</div><div className="orb-tag tag-ai"><Cpu size={13}/> AI</div></div>; }

const DeveloperDNA = lazy(() => import('./components/DeveloperDNA'));
const techMarks: Record<string, { mark: string; color: string }> = {
  Java:{mark:'J',color:'#f89820'}, Python:{mark:'Py',color:'#ffd343'}, JavaScript:{mark:'JS',color:'#f0db4f'}, TypeScript:{mark:'TS',color:'#3178c6'}, C:{mark:'C',color:'#659ad2'}, 'C++':{mark:'C+',color:'#00599c'},
  'Spring Boot':{mark:'S',color:'#6db33f'}, 'Spring Security':{mark:'S',color:'#6db33f'}, 'Spring Data JPA':{mark:'S',color:'#6db33f'}, Hibernate:{mark:'H',color:'#59666c'}, 'REST APIs':{mark:'↗',color:'#55dfcf'}, JWT:{mark:'JWT',color:'#fbbe43'}, PostgreSQL:{mark:'P',color:'#4169e1'}, MySQL:{mark:'My',color:'#00758f'}, MongoDB:{mark:'M',color:'#47a248'}, Redis:{mark:'R',color:'#dc382d'},
  React:{mark:'⚛',color:'#61dafb'}, 'Node.js':{mark:'N',color:'#68a063'}, 'Express.js':{mark:'Ex',color:'#dedede'}, FastAPI:{mark:'F',color:'#009688'}, Docker:{mark:'D',color:'#2496ed'}, Git:{mark:'G',color:'#f05032'}, GitHub:{mark:'GH',color:'#f0f6fc'}, Maven:{mark:'M',color:'#c71a36'}, 'Computer Vision':{mark:'CV',color:'#9b8cff'}, YOLO:{mark:'Y',color:'#a48cff'}, OpenCV:{mark:'CV',color:'#5c3ee8'}, 'Machine Learning':{mark:'ML',color:'#a78bfa'}, 'Deep Learning':{mark:'DL',color:'#bb86fc'}, CNN:{mark:'CNN',color:'#d58aff'}, 'Tailwind CSS':{mark:'≈',color:'#38bdf8'}, HTML5:{mark:'5',color:'#e34f26'}, CSS3:{mark:'3',color:'#1572b6'}, Linux:{mark:'L',color:'#fcc624'}, MATLAB:{mark:'M',color:'#e16737'}, NumPy:{mark:'np',color:'#4dabcf'}, Ultralytics:{mark:'U',color:'#8f6bff'}, 'ROS/ROS2':{mark:'ROS',color:'#22314e'}, 'Object Detection':{mark:'OD',color:'#72e4d4'}, 'Image Processing':{mark:'IP',color:'#5bc9dc'}
};
function TechIcon({name,mark,color}:{name:string;mark:string;color:string}) {
  if (name === 'JavaScript' || name === 'TypeScript') return <svg className="toolkit-logo-svg" viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="5" fill={color}/><text x="16" y="21" textAnchor="middle" fill={name==='JavaScript'?'#191919':'#fff'} fontSize="11" fontWeight="800">{name==='JavaScript'?'JS':'TS'}</text></svg>;
  if (name === 'React') return <svg className="toolkit-logo-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true"><g stroke={color} strokeWidth="1.8"><ellipse cx="16" cy="16" rx="13" ry="5.5"/><ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(120 16 16)"/></g><circle cx="16" cy="16" r="2.4" fill={color}/></svg>;
  if (name === 'Python') return <svg className="toolkit-logo-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M15.8 3.5c-6 0-6.2 2.7-6.2 5.2v3.7h7.8v1.6H6.8c-3.1 0-4.5 2.2-4.5 5.7s1.7 5.9 4.7 5.9h2.8v-3.5c0-3.2 1.8-5 5.2-5h6.2c2.1 0 3.8-1.7 3.8-3.8V8.7c0-3.4-2.8-5.2-9.2-5.2Z" fill="#3776ab"/><path d="M16.2 28.5c6 0 6.2-2.7 6.2-5.2v-3.7h-7.8V18h10.6c3.1 0 4.5-2.2 4.5-5.7s-1.7-5.9-4.7-5.9h-2.8v3.5c0 3.2-1.8 5-5.2 5h-6.2c-2.1 0-3.8 1.7-3.8 3.8v4.6c0 3.4 2.8 5.2 9.2 5.2Z" fill="#ffd343"/><circle cx="12.4" cy="7.2" r="1.2" fill="white"/><circle cx="19.7" cy="24.8" r="1.2" fill="white"/></svg>;
  if (name === 'Java') return <svg className="toolkit-logo-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M12 18h10l-1 6h-8l-1-6Z" fill={color}/><path d="M22 19h2c2 0 2 4-1 4M10 26c3 2 11 2 14 0M13 15c-2-2 3-3 3-5m2 5c-2-2 3-3 3-5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M14 27h9" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></svg>;
  if (name === 'Node.js') return <svg className="toolkit-logo-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="m16 2.8 12 6.8v13.1l-12 6.5L4 22.7V9.6l12-6.8Z" stroke={color} strokeWidth="2"/><text x="16" y="19.5" textAnchor="middle" fill={color} fontSize="8" fontWeight="800">JS</text></svg>;
  return <svg className="toolkit-logo-svg" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill={`color-mix(in srgb, ${color} 15%, transparent)`} stroke={color} strokeOpacity=".75"/><text x="16" y="20" textAnchor="middle" fill={color} fontSize={mark.length>2?'7':'11'} fontWeight="800">{mark}</text></svg>;
}
const officialTechSlugs: Record<string,string> = { Java:'java', Python:'python', JavaScript:'javascript', TypeScript:'typescript', C:'c', 'C++':'cplusplus', 'Spring Boot':'springboot', 'Spring Security':'springsecurity', 'Spring Data JPA':'spring', Hibernate:'hibernate', JWT:'jsonwebtokens', PostgreSQL:'postgresql', MySQL:'mysql', MongoDB:'mongodb', Redis:'redis', React:'react', 'Node.js':'nodedotjs', 'Express.js':'express', FastAPI:'fastapi', Docker:'docker', Git:'git', GitHub:'github', Maven:'apachemaven', YOLO:'ultralytics', OpenCV:'opencv', 'Machine Learning':'scikitlearn', 'Deep Learning':'pytorch', CNN:'tensorflow', 'Tailwind CSS':'tailwindcss', HTML5:'html5', CSS3:'css3', Linux:'linux', MATLAB:'matlab', NumPy:'numpy', Ultralytics:'ultralytics', 'ROS/ROS2':'ros' };
function TechBadge({ name }: { name: string }) { const logo = techMarks[name] || { mark:name.slice(0,2), color:'#65e0ce' }; const slug=officialTechSlugs[name]; const logoUrl=name==='Java'?'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg':slug?`https://cdn.simpleicons.org/${slug}/${logo.color.replace('#','')}`:''; return <span className="toolkit-badge" tabIndex={0} title={name}><i className="toolkit-logo" data-fallback={logo.mark} style={{'--tech-color':logo.color} as React.CSSProperties}>{logoUrl?<img src={logoUrl} alt="" loading="lazy" onError={e=>{e.currentTarget.style.display='none';}}/>:<TechIcon name={name} mark={logo.mark} color={logo.color}/>}</i><b>{name}</b></span>; }
function Mockup({ project }: { project: typeof projects[number] }) {
  const isPdfEditor = project.slug === 'voice-pdf-magic';
  const isRadar = project.slug === 'radar-target-detection';
  const isHealth = project.slug === 'healthsync';
  return <div className={`project-art art-${project.visual}`}>
    <div className="mockup-bar"><span /><span /><span /><div>✳&nbsp; {project.name}</div><ArrowUpRight size={13}/></div>
    <div className="visualization-label">{project.visual === 'career' ? 'CANDIHIRE · PROVIDED PRODUCT SCREENSHOT' : 'PORTFOLIO VISUALIZATION'}</div>
    {project.visual === 'career' ? <img className="candihire-project-image" src="/candihire-homepage.png" alt="CandiHire AI interview preparation, resume checker, and job search platform homepage" loading="lazy" />
      : project.visual === 'student' ? <div className="mock-student"><div className="mock-sidebar">✳<i/>⌂<i/>◫<i/>⌁<i/>○</div><div className="mock-student-inner"><span className="mock-overline">YOUR LEARNING SPACE</span><h3>A little progress<br/>goes a long way.</h3><div className="mock-course"><div className="course-art">✳</div><div><small>YOUR NEXT STEP</small><b>Build your momentum</b><small>One focused session at a time</small></div><ArrowRight size={15}/></div><div className="mock-bars"><i/><i/><i/><i/></div></div></div>
      : isHealth ? <div className="mock-health"><aside><b>H</b><i/>OVERVIEW<i/>PATIENTS<i/>QUEUE<i/>APPOINTMENTS</aside><div className="health-main"><span className="mock-overline">DOCTOO · HEALTHCARE WORKFLOWS</span><h3>Patient queue</h3><div className="health-columns"><article><small>REGISTRATION</small><b>Patient details</b><span>Contact · Visit · Notes</span></article><article><small>RECEPTION</small><b>Appointments</b><span>Check-in · Queue · Updates</span></article></div><div className="health-lines"><i/><i/><i/></div></div></div>
      : project.visual === 'voice' && isRadar ? <div className="mock-radar"><span className="mock-overline">RADAR TARGET DETECTION · SIGNAL STUDY</span><div className="radar-display"><div className="radar-circles"><i/><i/><i/><b/></div><div className="radar-signal"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div><div className="radar-caption"><span>TRANSMITTED SIGNAL</span><span>ECHO · FFT ANALYSIS</span></div></div>
      : project.slug === 'seismic-aura' ? <div className="mock-voice"><span className="mock-overline">SEISMIC AURA · VOICE AGENT CONCEPT</span><div className="waveform">{Array.from({length:34},(_,i)=><i key={i} style={{height:`${12+Math.abs(Math.sin(i*1.9))*52}px`}} />)}</div><div className="voice-circle">◉</div><p>Voice interface study</p><small>CONCEPT VISUALIZATION</small></div>
      : isPdfEditor ? <div className="mock-voice-pdf"><aside>PDF.js <i/>Pages <i/>Search <i/>Voice commands</aside><div className="voice-pdf-page"><span className="mock-overline">VOICE PDF MAGIC · DOCUMENT VIEW</span><h3>Voice-controlled<br/>PDF editor</h3><div className="pdf-line"/><div className="pdf-line short"/><div className="pdf-line"/><div className="pdf-line medium"/><div className="voice-command"><span>MIC</span><b>“Go to page two”</b><small>VOICE COMMAND PREVIEW</small></div></div></div>
      : project.visual === 'rescue' ? <div className="mock-rescue"><div className="rescue-map"><span className="map-path"/><i className="map-pin p1">✳</i><i className="map-pin p2">+</i><i className="map-pin p3">⌁</i><div className="map-card">MISSION VIEW <b>Detection & telemetry</b><span>Search-and-rescue dashboard concept</span></div></div></div>
      : <div className="mock-pdf"><div className="pdf-side">◧<i/>⌕<i/>☷<i/>⚙</div><div className="pdf-page"><small>LEARNING ASSISTANT · CONCEPT</small><h3>Make room<br/>to <em>learn</em><br/>at your pace.</h3><p>A student-support concept for study and academic tasks.</p><div className="pdf-line"/><div className="pdf-line short"/><div className="pdf-line"/></div><div className="pdf-voice"><span>✳</span> A study session, one step at a time <i>⌁</i></div></div>}
    <div className="art-index">{project.mark} / 09</div>
  </div>;
}

type PortfolioRoute = { kind: 'home' } | { kind: 'project'; slug: string } | { kind: 'profile'; network: 'linkedin' | 'github' } | { kind: 'leetcode' };
function readPortfolioRoute(): PortfolioRoute {
  const value = window.location.hash.replace(/^#/, '');
  if (value.startsWith('project/')) return { kind: 'project', slug: value.slice('project/'.length) };
  if (value === 'profile/linkedin' || value === 'linkedin') return { kind: 'profile', network: 'linkedin' };
  if (value === 'profile/github' || value === 'github') return { kind: 'profile', network: 'github' };
  if (value === 'profile/leetcode' || value === 'leetcode') return { kind: 'leetcode' };
  return { kind: 'home' };
}

const projectCaseNotes: Record<string, { heading: string; overview: string; work: string[] }> = {
  candihire: { heading: 'Backend systems for a career platform.', overview: 'At CandiHire, I contribute to backend workflows for an AI-powered interview and job-search product. My work covers the APIs and supporting data flows used by candidate, resume, job search, interview, and assessment features.', work: ['Designed and implemented 20+ REST endpoints.', 'Implemented JWT authentication and role-based authorization with Spring Security.', 'Worked with layered and Hexagonal Architecture, PostgreSQL, Spring Data JPA, and Redis caching.'] },
  'multi-agent-uav': { heading: 'Search and rescue, viewed from the air.', overview: 'A multi-agent UAV system for locating people in disaster-affected areas. The project connects computer-vision detection, backend services, and a monitoring interface for mission coordination.', work: ['Applied YOLO-based detection and CNN workflows to visual and thermal inputs.', 'Built FastAPI backend components that connect detection and monitoring.', 'Presented telemetry, mission information, events, status updates, and live video in a dashboard; explored LoRa mesh coordination.'] },
  timevault: { heading: 'A focused workspace for college learning.', overview: 'TimeVault is a college learning-management platform supporting student and faculty workflows, assignment submissions, and academic information.', work: ['Built Spring Boot REST APIs and JWT-based authentication for user and assignment management.', 'Used MySQL for application data persistence.', 'Designed responsive React and Tailwind dashboards for academic workflows.'] },
  healthsync: { heading: 'A connected view of hospital workflows.', overview: 'HealthSync is a full-stack hospital-management application for patient, doctor, and appointment workflows.', work: ['Connected responsive React interfaces to backend services.', 'Used Node.js, Express.js, MongoDB, and REST APIs for application workflows.'] },
  'radar-target-detection': { heading: 'Signal processing for radar echoes.', overview: 'A radar simulation exploring transmitted and echo signals, target-range estimation from signal timing, and frequency-domain characteristics.', work: ['Studied signal timing to estimate target range.', 'Used FFT analysis to examine frequency-domain behavior.'] },
  'student-success-copilot': { heading: 'An academic assistant concept.', overview: 'A student-focused assistant concept listed in the project portfolio. The project overview available here does not specify an implementation or feature set.', work: ['Concept: support student learning and academic tasks.', 'Implementation details are not included in the available project notes.'] },
  'seismic-aura': { heading: 'A voice-agent project.', overview: 'Seismic Aura is a voice-agent project title supplied for the portfolio. Its project README was not included with the available materials.', work: ['Voice-agent concept.', 'Technical implementation details can be added from the project repository.'] },
  'rescue-pathfinder': { heading: 'Computer vision for disaster response.', overview: 'Rescue Pathfinder is a drone-monitoring and person-detection project for disaster-response assistance.', work: ['YOLOv9-E person detection and image processing.', 'Drone telemetry visualization and real-time video streaming.', 'A rescue-monitoring dashboard.'] },
  'voice-pdf-magic': { heading: 'PDF work, controlled by voice.', overview: 'A voice-controlled PDF editor that turns spoken commands into document navigation and editing actions, aiming to make PDF interaction more accessible.', work: ['Integrated the Web Speech API for speech recognition.', 'Used PDF.js for document rendering and manipulation.', 'Added voice-driven navigation, text selection, and editing operations.'] },
};

function ProjectPage({ project, onBack }: { project: typeof projects[number]; onBack: () => void }) {
  const notes = projectCaseNotes[project.slug] || { heading: project.name, overview: project.description, work: [] };
  const repo = project.repo ? (project.repo.startsWith('CandiHire-App/') ? `https://github.com/${project.repo}` : `https://github.com/11U19H9R1M/${project.repo}`) : null;
  return <motion.main className="detail-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}>
    <header className="detail-topbar"><a href="#home" className="brand"><span className="brand-mark">K</span><span><b>KUSHIRAM</b><small>SOFTWARE & AI ENGINEER</small></span></a><button className="detail-back" onClick={onBack}><ArrowLeft size={15}/> Selected work</button></header>
    <article className="project-page-content"><div className="project-page-kicker">PROJECT {project.mark} / 09 <span>{project.type}</span></div><h1>{project.name}{project.sub&&<><br/><span>{project.sub}</span></>}</h1><p className="project-page-lede">{notes.heading}</p><div className="project-page-art"><Mockup project={project}/></div><div className="project-page-columns"><section><h2>Overview</h2><p>{notes.overview}</p><p>{project.description}</p></section><section><h2>What it includes</h2><ul>{notes.work.map((item)=><li key={item}>{item}</li>)}</ul><div className="project-tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div></section></div><div className="project-page-actions"><button className="button button-secondary" onClick={onBack}><ArrowLeft size={14}/> Back to all work</button>{repo&&<a className="button" href={repo} target="_blank" rel="noreferrer"><Github size={15}/> View repository <ArrowUpRight size={14}/></a>}</div></article>
  </motion.main>;
}

const githubRepos = [
  ['KUSHIRAM','Profile repository'],['kushiram-portfolio','Portfolio website'],['11U19H9R1M','GitHub profile repository'],['Git-Basics','Git fundamentals'],['student-placement-portal','Student placement portal'],['voice-pdf-magic','Voice PDF Magic'],['Voice-Activated-PDF-Editor','Voice-activated PDF editor'],['CandiHire-App/CandiHire.Server','CandiHire server'],['RuView','Repository'],['edureel-learn','Learning project'],['java-project','Java project'],['rescue-pathfinder-dashboard','Rescue Pathfinder dashboard'],['fc9f3f14-4529-4183-b41f-b3c0abf228bb','Project repository']
];

type GitHubRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
};
const repoFallback: GitHubRepository[] = githubRepos.map(([full_name]) => {
  const [owner = '11U19H9R1M', ...parts] = full_name.split('/');
  const name = parts[parts.length - 1] || owner;
  return { id: 0, name, full_name, html_url: `https://github.com/${full_name.includes('/') ? full_name : `11U19H9R1M/${name}`}`, description: null, language: null, stargazers_count: 0, forks_count: 0, updated_at: '', topics: [] };
});
const repoCacheKey = 'kushiram-github-repositories-v1';
const repoCacheAge = 15 * 60 * 1000;
const featuredRepositoryItems = [
  { title: 'Voice-Activated PDF Editor', aliases: ['voice-activated-pdf-editor', 'voice-pdf-magic'], kind: 'document' as const },
  { title: 'Student Placement Portal', aliases: ['student-placement-portal', 'student-placement-protal'], kind: 'placement' as const },
  { title: 'Rescue Pathfinder Dashboard', aliases: ['rescue-pathfinder-dashboard', 'rescue-pathfinder'], kind: 'rescue' as const },
];

function RepositoryArtwork({ kind }: { kind: 'document' | 'placement' | 'rescue' }) {
  if (kind === 'document') return <svg viewBox="0 0 360 190" className="repo-art-svg" aria-hidden="true"><path className="repo-art-wave" d="M0 105h42l11-19 12 42 15-69 17 92 17-55 13 20h34l12-16 12 31 15-67 16 58 12-17h40l12-22 13 42 15-20h51"/><rect x="95" y="26" width="168" height="136" rx="5" className="repo-art-paper"/><path className="repo-art-page-line" d="M119 56h116M119 70h91M119 96h118M119 110h108M119 124h75"/><circle cx="180" cy="144" r="5" className="repo-art-dot"/></svg>;
  if (kind === 'placement') return <svg viewBox="0 0 360 190" className="repo-art-svg" aria-hidden="true"><path className="repo-art-route" d="M58 95h70m0 0V49h74m-74 46v47h74m0-93v93m0-93h89m-89 93h89"/><g className="repo-art-nodes"><rect x="30" y="78" width="56" height="34" rx="5"/><rect x="174" y="32" width="56" height="34" rx="5"/><rect x="174" y="124" width="56" height="34" rx="5"/><rect x="275" y="32" width="56" height="34" rx="5"/><rect x="275" y="124" width="56" height="34" rx="5"/></g><circle className="repo-art-packet" r="4"><animateMotion dur="4s" repeatCount="indefinite" path="M58 95h70m0 0V49h74m-74 46v47h74m0-93h89m-89 93h89"/></circle><text x="42" y="99">API</text><text x="185" y="53">STUDENTS</text><text x="187" y="145">JOBS</text><text x="287" y="53">MATCH</text><text x="285" y="145">PORTAL</text></svg>;
  return <svg viewBox="0 0 360 190" className="repo-art-svg" aria-hidden="true"><path className="repo-art-map-grid" d="M30 30h300M30 65h300M30 100h300M30 135h300M30 170h300M50 20v150M95 20v150M140 20v150M185 20v150M230 20v150M275 20v150M320 20v150"/><path className="repo-art-route" d="M54 139l54-42 45 16 44-54 44 25 62-49"/><circle className="repo-art-route-glow" r="5"><animateMotion dur="4.6s" repeatCount="indefinite" path="M54 139l54-42 45 16 44-54 44 25 62-49"/></circle><g className="repo-art-checkpoints"><circle cx="54" cy="139" r="5"/><circle cx="153" cy="113" r="5"/><circle cx="197" cy="59" r="5"/><circle cx="309" cy="35" r="5"/></g><text x="40" y="159">START</text><text x="274" y="24">DESTINATION</text></svg>;
}

function repoCategory(repo: GitHubRepository) {
  const text = `${repo.full_name} ${repo.description || ''} ${repo.topics.join(' ')}`.toLowerCase();
  if (/rescue|vision|yolo|ai|machine-learning|uav/.test(text)) return 'AI & Vision';
  if (/placement|voice|portfolio|student|pdf|edureel|candihire/.test(text)) return 'Software';
  return 'Experiments';
}
function formatRepoDate(value: string) {
  if (!value) return 'Date unavailable';
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(value));
}
function GitHubRepositoryExplorer() {
  const reduceMotion = useReducedMotion();
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [hasLiveData, setHasLiveData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('All languages');
  const [category, setCategory] = useState('All repositories');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState(0);
  useEffect(() => {
    let active = true;
    let cached: GitHubRepository[] = [];
    try {
      const saved = window.localStorage.getItem(repoCacheKey);
      if (saved) {
        const parsed = JSON.parse(saved) as { savedAt: number; items: GitHubRepository[] };
        if (Date.now() - parsed.savedAt < repoCacheAge && Array.isArray(parsed.items)) cached = parsed.items;
      }
    } catch { /* Cache is optional; the API remains the source of truth. */ }
    if (cached.length) { setRepositories(cached); setHasLiveData(true); setLoading(false); }
    setLoadError(false);
    fetch('https://api.github.com/users/11U19H9R1M/repos?per_page=100&sort=updated', { headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' } })
      .then(response => { if (!response.ok) throw new Error(`GitHub returned ${response.status}`); return response.json() as Promise<GitHubRepository[]>; })
      .then(items => {
        if (!active || !Array.isArray(items)) return;
        const normalized = items.map(item => ({ ...item, topics: Array.isArray(item.topics) ? item.topics : [] }));
        setRepositories(normalized); setHasLiveData(true); setLoading(false);
        try { window.localStorage.setItem(repoCacheKey, JSON.stringify({ savedAt: Date.now(), items: normalized })); } catch { /* Continue without persistent cache. */ }
      })
      .catch(() => { if (!active) return; setRepositories(current => current.length ? current : repoFallback); setLoadError(true); setLoading(false); });
    return () => { active = false; };
  }, [refreshToken]);
  const languages = ['All languages', ...Array.from(new Set(repositories.map(repo => repo.language).filter((item): item is string => Boolean(item))).values()).sort()];
  const visible = repositories.filter(repo => {
    const text = `${repo.name} ${repo.full_name} ${repo.description || ''} ${repo.language || ''} ${repo.topics.join(' ')}`.toLowerCase();
    return text.includes(query.trim().toLowerCase()) && (language === 'All languages' || repo.language === language) && (category === 'All repositories' || repoCategory(repo) === category);
  });
  const featured = hasLiveData ? featuredRepositoryItems.map(item => ({ ...item, repo: repositories.find(repo => item.aliases.includes(repo.name.toLowerCase())) })).filter((item): item is typeof item & { repo: GitHubRepository } => Boolean(item.repo)) : [];
  const rescueRepositoryAvailable = featured.some(item => item.kind === 'rescue');
  return <section className="github-repository-workspace" aria-labelledby="github-repository-heading">
    <div className="github-repository-heading"><div><span className="profile-label">REPOSITORY WORKSPACE</span><h2 id="github-repository-heading">Beyond the Source Code.</h2><p>Selected builds, experiments, and the work behind them.</p></div><div className="github-repo-total"><motion.strong key={repositories.length} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}>{hasLiveData ? repositories.length : '—'}</motion.strong><span>PUBLIC REPOSITORIES</span></div></div>
    {(featured.length > 0 || (hasLiveData && !rescueRepositoryAvailable)) && <div className="github-featured-grid" aria-label="Featured repositories">{featured.map((item, index) => { const repo = item.repo; const kind = item.kind; return <motion.a key={repo.full_name} className={`github-featured-repo repo-feature-${kind}`} href={repo.html_url} target="_blank" rel="noreferrer" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: reduceMotion ? 0 : index * .1 }}><div className="github-feature-art"><span>FEATURED REPOSITORY · 0{index + 1}</span><RepositoryArtwork kind={kind}/></div><div className="github-feature-copy"><div><b>{repo.name}</b><ArrowUpRight size={16}/></div><p>{repo.description || 'Open repository to view the source, README, and project details.'}</p><span>{repo.language || 'Language not listed'} <i/> Updated {formatRepoDate(repo.updated_at)}</span></div></motion.a>;})}{hasLiveData && !rescueRepositoryAvailable && <motion.a href="#project/rescue-pathfinder" className="github-featured-repo repo-feature-rescue github-featured-case-study" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .45, delay: reduceMotion ? 0 : featured.length * .1 }}><div className="github-feature-art"><span>PORTFOLIO CASE STUDY · SOURCE NOT LISTED</span><RepositoryArtwork kind="rescue"/></div><div className="github-feature-copy"><div><b>Rescue Pathfinder Dashboard</b><ArrowUpRight size={16}/></div><p>This project has a portfolio case study, but no matching public repository was returned by GitHub.</p><span>View project details</span></div></motion.a>}</div>}
    <div className="github-explorer-tools"><div><span className="profile-label">EXPLORE ALL REPOSITORIES</span><p>{loading ? 'Syncing public GitHub data…' : loadError ? 'Showing available repository names; GitHub data could not be refreshed.' : 'Search, filter, or open a repository directly on GitHub.'}</p></div><div className="github-view-switch" role="group" aria-label="Repository view"><button type="button" className={view === 'grid' ? 'is-active' : ''} onClick={() => setView('grid')} aria-label="Grid view" aria-pressed={view === 'grid'}><Grid2X2 size={16}/></button><button type="button" className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')} aria-label="List view" aria-pressed={view === 'list'}><List size={17}/></button></div></div>
    <div className="github-repo-controls"><label className="github-repo-search"><Search size={17}/><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a repository…" aria-label="Search repositories"/><kbd>/</kbd></label><label className="github-repo-filter"><SlidersHorizontal size={15}/><select aria-label="Filter by category" value={category} onChange={event => setCategory(event.target.value)}><option>All repositories</option><option>AI & Vision</option><option>Software</option><option>Experiments</option></select></label><label className="github-repo-filter"><select aria-label="Filter by language" value={language} onChange={event => setLanguage(event.target.value)}>{languages.map(item => <option key={item}>{item}</option>)}</select></label><button className="github-refresh" type="button" onClick={() => { setLoading(true); setRefreshToken(value => value + 1); }} aria-label="Refresh repositories"><span>Refresh</span></button></div>
    <div className={`github-repo-explorer ${view === 'list' ? 'is-list' : 'is-grid'}`} aria-live="polite">{visible.length ? visible.map(repo => <motion.article layout={!reduceMotion} key={repo.full_name} className={`github-explorer-row${expanded === repo.full_name ? ' is-expanded' : ''}`} style={{'--repo-pointer-x':'50%','--repo-pointer-y':'50%'} as React.CSSProperties} onPointerMove={event => { const bounds = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--repo-pointer-x', `${event.clientX - bounds.left}px`); event.currentTarget.style.setProperty('--repo-pointer-y', `${event.clientY - bounds.top}px`); }}><button type="button" className="github-explorer-main" onClick={() => setExpanded(current => current === repo.full_name ? null : repo.full_name)} aria-expanded={expanded === repo.full_name}><span className="repo-mark"><GitBranch size={16}/></span><span className="github-explorer-name"><b>{repo.name}</b><small>{repo.description || 'Description not provided'}</small></span><span className="github-explorer-meta"><span className="github-repo-language">{repo.language || '—'}</span>{hasLiveData && <><span className="github-repo-stat"><Star size={14}/>{repo.stargazers_count}</span><span className="github-repo-stat"><GitFork size={14}/>{repo.forks_count}</span><span className="github-repo-updated">{formatRepoDate(repo.updated_at)}</span></>}</span><ArrowDown className="github-row-chevron" size={15}/></button>{expanded === repo.full_name && <motion.div className="github-repo-detail" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}><p>{repo.description || 'No description has been added to this repository.'}</p>{repo.topics.length > 0 && <div className="github-repo-topics">{repo.topics.map(topic => <span key={topic}>{topic}</span>)}</div>}<div><span>{repo.language || 'Language not listed'}</span>{hasLiveData && <span>{repo.stargazers_count} stars · {repo.forks_count} forks</span>}<a href={repo.html_url} target="_blank" rel="noreferrer">Open on GitHub <ArrowUpRight size={14}/></a></div></motion.div>}</motion.article>) : <div className="github-repo-empty"><Search size={20}/><b>No repositories match these filters.</b><button onClick={() => { setQuery(''); setLanguage('All languages'); setCategory('All repositories'); }}>Clear filters</button></div>}</div>
  </section>;
}

/* From Uiverse.io by ilkhoeri - https://uiverse.io/ilkhoeri/blue-wombat-46
 * MIT License, Copyright (c) ilkhoeri (ilkhoeri)
 * Adapted as an animated repository visual for the GitHub profile page.
 */
function RepositoryStack() {
  return <div className="repo-stack" aria-label="GitHub repositories, code, and branches" role="img"><div className="repo-stack-card"><div className="repo-stack-content"><span>G</span><Github size={34}/></div></div><div className="repo-stack-card"><div className="repo-stack-content"><span>R</span><GitBranch size={34}/></div></div><div className="repo-stack-card"><div className="repo-stack-content"><span>&lt;/&gt;</span><Code2 size={34}/></div></div><div className="repo-stack-lines"><i/><i/></div></div>;
}

function LeetCodePage({ onBack }: { onBack: () => void }) {
  return <motion.main className="detail-page profile-page leetcode-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}>
    <header className="detail-topbar"><a href="#home" className="brand"><span className="brand-mark">K</span><span><b>KUSHIRAM</b><small>SOFTWARE & AI ENGINEER</small></span></a><button className="detail-back" onClick={onBack}><ArrowLeft size={15}/> Portfolio</button></header>
    <article className="profile-page-content leetcode-profile-content"><div className="profile-cover leetcode-cover"><span>PROBLEM SOLVING · DATA STRUCTURES · ALGORITHMS</span></div><section className="profile-identity"><img className="profile-avatar" src="/kushiram-profile.jpg" alt="Gadde Kushiram"/><div><span className="profile-label">LEETCODE PROFILE</span><h1>kushiram1245</h1><p>Practicing algorithms and data structures, one problem at a time.</p><span className="profile-location">LeetCode profile · public activity and submissions</span></div><a className="button leetcode-visit" href={resume.leetcode} target="_blank" rel="noreferrer"><Code2 size={16}/> Open LeetCode <ArrowUpRight size={14}/></a></section><div className="leetcode-feature-grid"><section><span className="profile-label">A PLACE TO PRACTICE</span><h2>Thinking clearly,<br/>one problem at a time.</h2><p>This portfolio page links directly to my LeetCode account, where you can see my current problem-solving activity and submitted solutions.</p><a className="leetcode-wide-link" href={resume.leetcode} target="_blank" rel="noreferrer"><span className="leetcode-symbol">LC</span><span><b>kushiram1245</b><small>leetcode.com/u/kushiram1245</small></span><ArrowUpRight size={18}/></a></section><aside><span className="profile-label">FOCUS AREAS</span><div className="leetcode-focus"><b>Data structures</b><span>Building sound fundamentals for organizing and working with data.</span></div><div className="leetcode-focus"><b>Algorithms</b><span>Practicing clear approaches to common computational problems.</span></div><div className="leetcode-focus"><b>Consistency</b><span>Learning through implementation, review, and iteration.</span></div></aside></div></article>
  </motion.main>;
}

function ProfilePage({ network, onBack }: { network: 'linkedin' | 'github'; onBack: () => void }) {
  const linkedin = network === 'linkedin';
  return <motion.main className={`detail-page profile-page ${linkedin?'linkedin-page':'github-page'}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}>
    <header className="detail-topbar"><a href="#home" className="brand"><span className="brand-mark">K</span><span><b>KUSHIRAM</b><small>SOFTWARE & AI ENGINEER</small></span></a><button className="detail-back" onClick={onBack}><ArrowLeft size={15}/> Portfolio</button></header>
    {linkedin ? <article className="profile-page-content"><div className="profile-cover linkedin-cover"><span>SOFTWARE ENGINEERING · APPLIED AI</span></div><section className="profile-identity"><img className="profile-avatar" src="/kushiram-profile.jpg" alt="Gadde Kushiram"/><div><span className="profile-label">LINKEDIN PROFILE</span><h1>Gadde Kushiram</h1><p>Full-Stack Developer | AI Engineer · React, Java, Spring Boot & Python</p><span className="profile-location">Hyderabad, Telangana, India · MLR Institute of Technology</span></div><UiverseFollowLink href={resume.linkedin} network="LinkedIn"/></section><div className="profile-sections"><section><span className="profile-label">ABOUT</span><h2>Building useful software, from interface to backend.</h2><p>I’m a Full-Stack Developer and AI Engineer interested in modern software products, scalable applications, and intelligent systems. I enjoy working across the software-development lifecycle: shaping user interfaces, building backend services, connecting data, and integrating AI features.</p><p>My focus is turning complex ideas into practical, reliable digital products.</p></section><section><span className="profile-label">EXPERIENCE</span><div className="profile-role"><b>Backend Developer Intern</b><span>CandiHire · Jul 2026 – Present</span><p>Contributing to backend workflows for recruitment, resumes, job search, interviews, and assessments. Built 20+ REST endpoints and worked with Spring Security, JWT, PostgreSQL, Spring Data JPA, Redis, and layered architecture.</p></div><div className="profile-role"><b>Full-Stack Developer Intern</b><span>Doctoo · Jan 2026 – Jul 2026</span><p>Developed healthcare queue-management features for patient registration, appointment booking, and receptionist workflows using React.js, Java, Spring Boot, and MySQL.</p></div></section><section><span className="profile-label">EDUCATION</span><div className="profile-role"><b>B.Tech, Electronics and Communication Engineering</b><span>MLR Institute of Technology · 2022–2026</span><p>CGPA 7.96 / 10 · Hyderabad, Telangana</p></div><div className="profile-role"><b>Intermediate</b><span>Narayana Junior College · 2019–2021</span><p>85.44%</p></div></section><section><span className="profile-label">CERTIFICATIONS</span><div className="profile-role"><b>Database Management Systems</b><span>NPTEL · September 2025</span></div><div className="profile-role"><b>Data Analytics Course Completion</b><span>Cisco · November 2024</span></div></section><section><span className="profile-label">FEATURED WORK</span><a className="profile-featured-work" href="#project/candihire"><b>CandiHire</b><span>Backend development · recruitment workflows · REST APIs</span><ArrowUpRight size={15}/></a><a className="profile-featured-work" href="#project/multi-agent-uav"><b>Multi-Agent UAV Search & Rescue</b><span>Computer vision · mission monitoring · UAV telemetry</span><ArrowUpRight size={15}/></a></section></div></article> : <article className="profile-page-content github-profile-content"><div className="profile-cover github-cover"><span>BUILDING IN PUBLIC · CODE · CURIOSITY</span></div><div className="github-profile-head"><img className="profile-avatar github-avatar" src="/kushiram-profile.jpg" alt="Gadde Kushiram"/><div><span className="profile-label">GITHUB PROFILE</span><h1>11U19H9R1M</h1><p>Gadde Kushiram · Full-Stack Developer & AI Engineer</p><span className="profile-location">React · Java · Spring Boot · Python · AI & Computer Vision</span></div><UiverseFollowLink href={resume.github} network="GitHub"/></div><div className="profile-sections"><section className="github-readme-panel"><div><span className="profile-label">PROFILE README</span><h2>Full Stack Development | AI Engineering</h2><p>I enjoy building modern software products, scalable applications, and AI-enabled systems. My work spans frontend interfaces, backend APIs, databases, and computer-vision applications.</p></div><RepositoryStack/></section></div><GitHubRepositoryExplorer/></article>}
  </motion.main>;
}

export function App() {
  const portfolioRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const projectsTrackRef = useRef<HTMLDivElement | null>(null);
  const [pageRoute, setPageRoute] = useState<PortfolioRoute>(() => readPortfolioRoute());
  const [welcomeVisible, setWelcomeVisible] = useState(shouldShowWelcome);
  const [submitted, setSubmitted] = useState(false);
  const [mailto, setMailto] = useState('');
  const [resumePage, setResumePage] = useState(1);
  const [resumeZoom, setResumeZoom] = useState(100);
  const [failedResumePages, setFailedResumePages] = useState<number[]>([]);
  const [resumeFullscreen, setResumeFullscreen] = useState(false);
  const resumeWindowRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!welcomeVisible) return;
    try { window.sessionStorage.setItem('kushiram-welcome-shown', '1'); } catch { /* Welcome remains available without storage. */ }
    const timeout = window.setTimeout(() => setWelcomeVisible(false), reduceMotion ? 500 : 3200);
    return () => window.clearTimeout(timeout);
  }, [welcomeVisible, reduceMotion]);
  const project = projects[activeProject];
  const visibleProjects = activeCategory === 'all' ? projects : projects.filter((item) => item.category === activeCategory);
  const nav = [['Home','#home'],['About','#about'],['Skills','#skills'],['Projects','#projects'],['Experience','#experience'],['Achievements','#recognition'],['Resume','#resume'],['Contact','#contact']];
  const goProject = (n: number) => setActiveProject((n + projects.length) % projects.length);
  useEffect(() => {
    const syncRoute = () => {
      const next = readPortfolioRoute();
      setPageRoute(next);
      if (next.kind === 'home') requestAnimationFrame(() => {
        const target = window.location.hash.slice(1);
        if (target && target !== 'home') document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);
  useEffect(() => { const sync = () => setResumeFullscreen(Boolean(document.fullscreenElement)); document.addEventListener('fullscreenchange', sync); return () => document.removeEventListener('fullscreenchange', sync); }, []);
  const toggleResumeFullscreen = async () => {
    const target = resumeWindowRef.current;
    if (!target) return;
    if (document.fullscreenElement) { await document.exitFullscreen(); setResumeFullscreen(false); }
    else if (target.requestFullscreen) { await target.requestFullscreen(); setResumeFullscreen(true); }
  };

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.resume-preview'));
    if (!('IntersectionObserver' in window)) { nodes.forEach((node) => node.classList.add('is-in-view')); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      const node = entry.target as HTMLElement;
      node.classList.toggle('is-in-view', entry.isIntersecting);
      const count = node.querySelector<HTMLElement>('[data-counter]');
      if (!entry.isIntersecting || !count || count.dataset.started) return;
      count.dataset.started = 'true';
      if (reduceMotion) { count.textContent = `${count.dataset.counter}+`; return; }
      const end = Number(count.dataset.counter), started = performance.now(), duration = 1150;
      const frame = (now: number) => { const progress = Math.min((now - started) / duration, 1); count.textContent = `${Math.round(end * (1 - Math.pow(1 - progress, 3)))}+`; if (progress < 1) requestAnimationFrame(frame); };
      count.textContent = '0+'; requestAnimationFrame(frame);
    }), { rootMargin: '80px', threshold: .08 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.resume-window,.toolkit-badge,.orb-tag'));
    const move = (event: PointerEvent) => {
      const element = event.currentTarget as HTMLElement;
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      element.style.setProperty('--spot-x', `${x * 100}%`);
      element.style.setProperty('--spot-y', `${y * 100}%`);
      if (element.classList.contains('toolkit-badge')) {
        element.style.setProperty('--mag-x', `${(x - .5) * 7}px`);
        element.style.setProperty('--mag-y', `${(y - .5) * 7}px`);
      }
    };
    const leave = (event: PointerEvent) => {
      const element = event.currentTarget as HTMLElement;
      element.style.setProperty('--mag-x', '0px');
      element.style.setProperty('--mag-y', '0px');
    };
    targets.forEach((element) => { element.addEventListener('pointermove', move); element.addEventListener('pointerleave', leave); });
    return () => targets.forEach((element) => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave); });
  }, []);

  useEffect(() => {
    if (reduceMotion || !portfolioRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: .09, smoothWheel: true, anchors: true, respectReducedMotion: true });
    const unsubscribe = lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.to('.hero-grid', { yPercent: 9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .7 } });
      gsap.to('.hero-glow', { yPercent: 16, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .7 } });
      gsap.utils.toArray<HTMLElement>('.timeline-node, .project-art-wrap, .recognition-card').forEach((element, index) => {
        gsap.fromTo(element, { y: 22, autoAlpha: .72 }, { y: 0, autoAlpha: 1, duration: .7, delay: (index % 2) * .06, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 88%', toggleActions: 'play none none reverse' } });
      });

      const journey = document.querySelector<HTMLElement>('.timeline');
      const track = journey?.querySelector<HTMLElement>('.timeline-energy');
      const fill = journey?.querySelector<HTMLElement>('.timeline-energy-fill');
      const orb = journey?.querySelector<HTMLElement>('.timeline-energy-orb');
      const rows = journey ? Array.from(journey.querySelectorAll<HTMLElement>('.timeline-row')) : [];
      if (journey && track && fill && orb && rows.length) {
        const power = gsap.timeline({
          scrollTrigger: {
            trigger: journey,
            start: 'top 62%',
            end: 'bottom 42%',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (trigger) => {
              const trackTop = track.getBoundingClientRect().top;
              const orbY = trigger.progress * track.clientHeight;
              let active = -1;
              rows.forEach((row, index) => {
                const node = row.querySelector<HTMLElement>('.timeline-node');
                if (node && node.getBoundingClientRect().top + node.offsetHeight / 2 - trackTop <= orbY + 2) active = index;
              });
              rows.forEach((row, index) => {
                row.classList.toggle('is-reached', index <= active);
                row.classList.toggle('is-active', index === active);
              });
            },
          },
        });
        power.fromTo(fill, { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top center', ease: 'none' }, 0)
          .fromTo(orb, { top: '0%' }, { top: '100%', ease: 'none' }, 0);
      }


    }, portfolioRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      unsubscribe();
      gsap.ticker.remove(tick);
      context.revert();
      lenis.destroy();
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const light = document.createElement('div');
    light.className = 'pointer-light';
    light.setAttribute('aria-hidden', 'true');
    document.body.appendChild(light);
    let frame = 0;
    let x = 0;
    let y = 0;
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      light.classList.add('is-visible');
      if (!frame) frame = requestAnimationFrame(() => {
        light.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        frame = 0;
      });
    };
    const leave = () => light.classList.remove('is-visible');
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      if (frame) cancelAnimationFrame(frame);
      light.remove();
    };
  }, [reduceMotion]);

  if (pageRoute.kind === 'project') {
    const selected = projects.find((item) => item.slug === pageRoute.slug) || projects[0];
    return <><WelcomeLoader visible={welcomeVisible} onSkip={() => setWelcomeVisible(false)} /><ProjectPage project={selected} onBack={() => { window.location.hash = '#projects'; }} /></>;
  }
  if (pageRoute.kind === 'profile') return <><WelcomeLoader visible={welcomeVisible} onSkip={() => setWelcomeVisible(false)} /><ProfilePage network={pageRoute.network} onBack={() => { window.location.hash = '#home'; }} /></>;
  if (pageRoute.kind === 'leetcode') return <><WelcomeLoader visible={welcomeVisible} onSkip={() => setWelcomeVisible(false)} /><LeetCodePage onBack={() => { window.location.hash = '#home'; }} /></>;

  return <><WelcomeLoader visible={welcomeVisible} onSkip={() => setWelcomeVisible(false)} /><motion.main ref={portfolioRef} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .65, ease: [.2, .7, .2, 1] }}>
    <header className="topbar"><a href="#home" className="brand"><span className="brand-mark">K</span><span><b>KUSHIRAM</b><small>SOFTWARE & AI ENGINEER</small></span></a><nav className={menuOpen ? 'nav-open' : ''}>{nav.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav><a className="nav-cta" href="#contact"><span className="status-dot"/> Let’s talk <ArrowUpRight size={13}/></a><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button></header>

    <section className="hero" id="home"><div className="hero-grid"/><div className="hero-glow"/><motion.div className="hero-content" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .1, ease: [.2, .7, .2, 1] }}><motion.div variants={easeReveal} initial="hidden" animate="visible" className="hero-copy"><motion.div variants={fade} className="eyebrow-pill"><span className="status-dot"/> SOFTWARE ENGINEER <span className="pill-sep">/</span> AI ENGINEER</motion.div><motion.h1 variants={fade}>Building<br/>intelligent<br/><span>systems with AI.</span></motion.h1><motion.p variants={fade} className="hero-description">Software engineer building with Java, Spring Boot, React, and AI — from dependable backend services to thoughtful full-stack applications.</motion.p><motion.div variants={fade} className="hero-tags">{['Java & Spring Boot','React','AI & Computer Vision'].map(x=><span key={x}>{x}</span>)}</motion.div><motion.div variants={fade} className="hero-actions"><Button href="#projects">View my work</Button><a href="#about" className="text-link">About me <ArrowUpRight size={14}/></a></motion.div></motion.div><motion.div className="hero-visual" initial={reduceMotion?'visible':'hidden'} animate="visible" transition={{duration:1,delay:.2}}><Orb/><div className="profile-card"><span className="profile-icon"><Code2 size={15}/></span><div><b>Gadde Kushiram</b><small>Software Engineer · AI & Backend</small></div><span className="profile-online"/></div><div className="profile-caption">JAVA · BACKEND · APPLIED AI<br/>HYDERABAD, INDIA</div></motion.div></motion.div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><i><ArrowDown size={13}/></i></a><div className="hero-index">01 — 11</div></section>

    <section className="about section-pad" id="about"><div className="section-shell"><div className="about-intro-grid"><Heading eyebrow="A LITTLE ABOUT ME" title={<>Software engineer.<br/><span>AI & backend builder.</span></>} copy="I’m Gadde Kushiram, a software engineer based in Hyderabad with a B.Tech in Electronics and Communication Engineering."/><Suspense fallback={<div className="developer-dna dna-loading" aria-hidden="true"/>}><DeveloperDNA/></Suspense></div><div className="about-layout"><Reveal className="about-card"><div className="card-icon"><Terminal size={17}/></div><Kicker>THE WAY I WORK</Kicker><h3>Strong foundations.<br/>Useful <em>intelligence.</em></h3><p>I work across backend engineering, AI-powered applications, computer vision, and data-driven systems. I care about reliable APIs, secure access, sound data design, and maintainable software.</p><div className="mini-tags"><span>Backend</span><span>Computer vision</span><span>AI applications</span></div><span className="card-watermark">01</span></Reveal><Reveal className="about-story"><Kicker>ENGINEERING PHILOSOPHY</Kicker><h3>Make intelligent systems<br/><span>reliable in the real world.</span></h3><p>My approach pairs practical problem solving with strong software engineering fundamentals: clear interfaces between components, appropriate data structures, thoughtful security, and consistent error handling.</p><p>I’m interested in software engineering, AI engineering, backend systems, computer vision, data platforms, and AI-enabled applications.</p><div className="principles"><span><i/> Understand</span><span><i/> Design</span><span><i/> Build</span><span><i/> Refine</span></div></Reveal></div></div></section>

    <section className="journey section-pad" id="journey"><div className="section-shell"><div className="journey-intro"><div><Kicker>THE PATH SO FAR</Kicker><h2>Learning by<br/><span>making.</span></h2><p>A growing journey through engineering fundamentals, software, and intelligent systems.</p></div><div className="journey-stamp"><span>JOURNEY</span><b>01<span> / 04</span></b><small>THE NEXT CHAPTER IS OPEN</small></div></div><div className="timeline"><div className="timeline-energy" aria-hidden="true"><span className="timeline-energy-fill"/><span className="timeline-energy-orb"><i/></span></div>{timeline.map((item,i)=><Reveal className={`timeline-row ${item.side}`} key={item.title}><div className="timeline-node"><span>{item.icon}</span></div><article className="timeline-card"><div className="timeline-meta"><span><i className="status-dot"/>{item.date}</span><small>0{i+1} / MILESTONE</small></div><h3>{item.title}</h3><h4>{item.subtitle}</h4><p>{item.text}</p><div className="timeline-foot"><span>ENGINEERING · LEARNING · BUILDING</span><ArrowUpRight size={13}/></div></article></Reveal>)}</div><div className="journey-signoff"><Sparkles size={16}/><span>Always learning. Always building.</span><span className="journey-signoff-note">GOOD THINGS TAKE CURIOSITY.</span></div></div></section>

    <section className="skills section-pad" id="skills"><div className="section-shell"><Heading eyebrow="CAPABILITIES" title={<>The tools I use<br/><span>to make things work.</span></>} copy="A practical set of tools for backend systems, full-stack products, and applied AI."/><div className="skills-grid skills-grid-editorial">{groups.map((g,i)=><article key={g.title} className={`skill-card skill-card-editorial ${g.span||''}`}><div className="skill-meta"><span>0{i+1} / 04</span><small>{g.note.split('/')[1]?.trim()}</small></div><h3>{g.title}</h3><p>{i===0?'API design, authentication, database integration, and service-layer development.':i===1?'Computer vision, model integration, and AI-assisted application development.':i===2?'Responsive interfaces and frontend workflows connected to APIs.':'Version control, containers, and everyday engineering tools.'}</p><div className="skill-pills">{g.skills.map(name=><TechBadge key={name} name={name}/>)}</div></article>)}</div></div></section>

    <section className="education section-pad" id="education"><div className="section-shell"><div className="education-head"><Kicker>EDUCATION</Kicker><h2>Built on <span>curiosity.</span></h2><p>The foundations that shaped how I think, learn, and approach hard problems.</p></div><div className="education-journey education-static"><article className="edu-static-entry"><span className="edu-static-year">2019 — 2021 <i>01</i></span><div><h3>Intermediate Education</h3><h4>Narayana Junior College</h4><p>Hyderabad, Telangana</p></div><div className="edu-static-result"><span>ACADEMIC RESULT</span><b>85.44<small>%</small></b></div></article><article className="edu-static-entry"><span className="edu-static-year">2022 — 2026 <i>02</i></span><div><h3>B.Tech — Electronics and Communication Engineering</h3><h4>MLR Institute of Technology</h4><p>Hyderabad, Telangana</p></div><div className="edu-static-result"><span>ACADEMIC RESULT</span><b>7.96<small> / 10 CGPA</small></b></div></article></div></div></section>

    <section className="projects section-pad" id="projects"><div className="section-shell"><Heading eyebrow="SELECTED WORK" title={<>Made to solve.<br/><span>Built to explore.</span></>} copy="Nine projects across AI, software products, and engineering experiments. Select a project to explore its work and tools."/><div className="project-filter" role="tablist" aria-label="Filter projects">{[['all','ALL WORK'],['ai','AI & INTELLIGENT SYSTEMS'],['software','SOFTWARE PRODUCTS'],['experiments','EXPERIMENTS']].map(([key,label])=><button key={key} role="tab" aria-selected={activeCategory===key} className={activeCategory===key?'filter-active':''} onClick={()=>setActiveCategory(key)}>{activeCategory===key&&<i/>}{label}</button>)}</div><p className="project-result-count">SHOWING {String(visibleProjects.length).padStart(2,'0')} / 09 PROJECTS</p><div className="project-carousel-tools"><span>SWIPE OR SCROLL TO EXPLORE</span><div><button type="button" aria-label="Previous projects" onClick={()=>projectsTrackRef.current?.scrollBy({left:-projectsTrackRef.current.clientWidth*.8,behavior:"smooth"})}><ArrowLeft size={16}/></button><button type="button" aria-label="Next projects" onClick={()=>projectsTrackRef.current?.scrollBy({left:projectsTrackRef.current.clientWidth*.8,behavior:"smooth"})}><ArrowRight size={16}/></button></div></div><div className="project-grid project-carousel" ref={projectsTrackRef}>{visibleProjects.map((item)=><a className="project-card" href={`#project/${item.slug}`} key={item.slug}><div className="project-card-art"><Mockup project={item}/><span className="project-card-open"><ArrowUpRight size={17}/></span></div><div className="project-card-copy"><div className="project-card-meta"><span>{item.mark} / 09</span><span>{item.type}</span></div><h3>{item.name}</h3>{item.sub&&<h4>{item.sub}</h4>}<p>{item.description}</p><div className="project-tags">{item.tags.slice(0,4).map((tag)=><span key={tag}>{tag}</span>)}</div><span className="project-card-link">OPEN PROJECT <ArrowUpRight size={14}/></span></div></a>)}</div></div></section>

    <section className="freelance section-pad" id="experience"><div className="section-shell"><div className="experience-intro"><div><Kicker>PROFESSIONAL CONTRIBUTIONS</Kicker><h2>Work grounded<br/><span>in real problems.</span></h2></div><p>Engineering contributions across healthcare software, recruitment systems, and computer-vision projects.</p></div><article className="experience-entry"><div className="experience-index">01 <span>JUL 2026 — PRESENT</span></div><div className="experience-main"><p className="experience-kind">CANDIHIRE · BACKEND DEVELOPER INTERN</p><h3>Building dependable<br/>recruitment workflows.</h3><p>Contributed to candidate operations, resume management, job search, interviews, and MCQ assessment workflows for an AI-powered interview and job-search platform.</p><p>Designed and contributed to 20+ REST endpoints, implemented JWT authentication and role-based security, and worked with layered architecture, PostgreSQL, Spring Data JPA, and Redis.</p><div className="contrib-tags"><span>Java</span><span>Spring Boot</span><span>Spring Security</span><span>PostgreSQL</span><span>Redis</span><span>JWT</span></div></div><div className="experience-aside"><b>20+</b><span>REST ENDPOINTS</span><small>Candidate · Resume<br/>Interview · Assessment</small></div></article><article className="experience-entry experience-entry-secondary"><div className="experience-index">02 <span>JAN — JUL 2026</span></div><div className="experience-main"><p className="experience-kind">DOCTOO · FULL-STACK DEVELOPER INTERN</p><h3>Making healthcare<br/>queues easier to manage.</h3><p>Developed features for a smart healthcare queue-management platform, including patient registration, appointment booking, patient check-ins, and receptionist workflows.</p><p>Built Spring Boot services and REST APIs with MySQL persistence, reusable React components, server-side validation, and exception handling. Tested backend and frontend integration across the application workflows.</p><div className="contrib-tags"><span>React.js</span><span>Java</span><span>Spring Boot</span><span>MySQL</span><span>REST APIs</span></div></div><div className="experience-aside experience-aside-note"><Code2 size={22}/><span>HEALTHCARE<br/>QUEUE MANAGEMENT</span></div></article><article className="experience-entry experience-entry-secondary"><div className="experience-index">03 <span>AI & COMPUTER VISION</span></div><div className="experience-main"><p className="experience-kind">SEARCH & RESCUE · UAV SYSTEM</p><h3>Computer vision<br/>for field scenarios.</h3><p>Developed YOLO-based object detection and CNN vision workflows for visual and thermal inputs, alongside UAV telemetry and mission monitoring.</p><div className="contrib-tags"><span>Python</span><span>YOLO</span><span>CNN</span><span>OpenCV</span><span>FastAPI</span><span>ROS / ROS2</span></div></div><div className="experience-aside experience-aside-note"><Code2 size={22}/><span>VISION · TELEMETRY<br/>MISSION MONITORING</span></div></article><div className="experience-cta"><p>Interested in thoughtful software and useful AI?</p><a href="#contact" className="text-link">Start a conversation <ArrowUpRight size={14}/></a></div></div></section>

    <section className="recognition section-pad" id="recognition"><div className="section-shell"><div className="recognition-head"><div><Kicker>RECOGNITION & GROWTH</Kicker><h2>A practice of <span>progress.</span></h2><p>Recognition for contributions, alongside continued learning.</p></div><span className="recognition-range">CANDIHIRE <b>NOVEMBER 2026</b></span></div><Reveal className="recognition-card"><div className="recognition-art recognition-award"><img src="/candihire-award.png" alt="CandiHire Best Employee Award certificate presented to Kushiram Gadde on 10 November 2026" loading="lazy"/></div><div className="recognition-info"><Kicker>RECOGNITION · CANDIHIRE</Kicker><span className="recognition-date">10 NOVEMBER 2026</span><h3>Best Employee Award<br/><span>CandiHire</span></h3><p>Recognized for contributions, professional commitment, and dedication to CandiHire’s success and growth. Also completed NPTEL Database Management Systems (Sep 2024) and Cisco Data Analytics (Nov 2024).</p><div className="recognition-footer"><span><i className="status-dot"/> EMPLOYEE RECOGNITION</span><span>2 CERTIFICATES · 2024 <ArrowUpRight size={13}/></span></div></div><div className="recognition-bottom"><span>01 &nbsp; CANDIHIRE · BEST EMPLOYEE</span><span>02 &nbsp; NPTEL · DBMS</span><span>03 &nbsp; CISCO · DATA ANALYTICS</span><span>04 &nbsp; NOV 2026</span></div></Reveal></div></section>

    <section className="resume-section section-pad" id="resume"><div className="section-shell"><div className="resume-head"><Kicker>THE PROFESSIONAL PROFILE</Kicker><h2>A practice of <span>building.</span></h2><p>Software Engineer · AI & Backend Development · Hyderabad, Telangana, India.</p></div><div className="resume-layout"><Reveal className="resume-copy"><Kicker>SOFTWARE ENGINEERING · APPLIED AI</Kicker><h3>Thoughtful ideas.<br/>Practical systems.<br/><span>Room to grow.</span></h3><p>Full-Stack Developer Intern at Doctoo (Jan–Jul 2026), followed by Backend Developer Intern at CandiHire (Jul 2026–present). Experience across React, Java/Spring Boot, REST APIs, JWT authentication, PostgreSQL, Redis, and MySQL.</p><div className="resume-stats"><div><b>AI</b><span>INTELLIGENT SYSTEMS</span></div><div><b>WEB</b><span>SOFTWARE PRODUCTS</span></div><div><b>ECE</b><span>ENGINEERING ROOTS</span></div></div><div className="resume-actions"><a href="/resume.pdf" download className="button"><Download size={14}/> Download resume <ArrowUpRight size={13}/></a><a href="mailto:kushiram1245@gmail.com" className="text-link">Let’s talk <ArrowUpRight size={14}/></a></div><span className="resume-social"><Link size={13}/> CONNECT THROUGH THE CONTACT SECTION</span></Reveal><Reveal className="resume-preview"><div className="resume-window" ref={resumeWindowRef}><div className="resume-windowbar"><span/><span/><span/><i>RESUME.PDF · PAGE {String(resumePage).padStart(2,'0')}</i><span className="resume-windowbar-mark">↗</span></div><div className="resume-controls" aria-label="Resume document controls"><div><button type="button" onClick={()=>setResumePage(p=>Math.max(1,p-1))} aria-label="Previous page" disabled={resumePage===1}><ArrowLeft size={15}/></button><span>PAGE <b>{String(resumePage).padStart(2,'0')}</b> / 02</span><button type="button" onClick={()=>setResumePage(p=>Math.min(2,p+1))} aria-label="Next page" disabled={resumePage===2}><ArrowRight size={15}/></button></div><div><button type="button" onClick={()=>setResumeZoom(z=>Math.max(75,z-10))} aria-label="Zoom out" disabled={resumeZoom<=75}><ZoomOut size={15}/></button><span>{resumeZoom}%</span><button type="button" onClick={()=>setResumeZoom(z=>Math.min(125,z+10))} aria-label="Zoom in" disabled={resumeZoom>=125}><ZoomIn size={15}/></button><button type="button" onClick={toggleResumeFullscreen} aria-label={resumeFullscreen?'Exit fullscreen':'View fullscreen'}>{resumeFullscreen?<Minimize2 size={15}/>:<Maximize2 size={15}/>}</button></div></div><div className="resume-canvas">{[1,2].map(page=><img key={page} className={`resume-page-image ${resumePage===page?"is-active":"is-hidden"}`} src={`/resume-page-${page}.png`} onError={()=>setFailedResumePages(p=>p.includes(page)?p:[...p,page])} onLoad={()=>setFailedResumePages(p=>p.filter(item=>item!==page))} alt={`Gadde Kushiram resume, page ${page} of 2`} loading="eager" decoding="async" fetchPriority="high" style={{height:`${resumeZoom}%`}} />)}<span className="resume-scan" aria-hidden="true"/>{failedResumePages.includes(resumePage)&&<a className="resume-image-fallback" href="/resume.pdf" target="_blank" rel="noreferrer">Preview unavailable — open the PDF instead</a>}</div><div className="resume-status"><span><i/> {failedResumePages.includes(resumePage)?"PREVIEW UNAVAILABLE":"DOCUMENT READY"}</span><a href="/resume.pdf" download><Download size={13}/> DOWNLOAD PDF</a></div></div></Reveal></div><div className="resume-bottom"><span>01 — ACADEMIC BACKGROUND</span><span>02 — TECHNICAL INTERESTS</span><span>03 — CONTINUOUS LEARNING</span></div></div></section>

    <section className="contact section-pad" id="contact"><div className="section-shell"><div className="contact-intro"><Kicker>LET’S CONNECT</Kicker><h2>Good work begins<br/>with a <span>conversation.</span></h2><p>Have a thoughtful project, a question, or just want to talk engineering? I’d be glad to hear from you.</p></div><div className="contact-layout"><Reveal className="contact-details"><div className="availability"><div className="card-icon"><AtSign size={17}/></div><div><span>CURRENTLY OPEN</span><b>Open to good conversations</b></div><i className="status-dot"/></div><div className="detail-list"><span className="detail-label">SAY HELLO</span><a href={`mailto:${resume.email}`}><span className="detail-icon"><Mail size={15}/></span><span><small>EMAIL</small><b>{resume.email}</b></span><ArrowUpRight size={14}/></a><a href={`tel:${resume.phone.replaceAll(' ','')}`}><span className="detail-icon"><Phone size={15}/></span><span><small>PHONE</small><b>{resume.phone}</b></span><ArrowUpRight size={14}/></a><div className="location-row"><span className="detail-icon"><MapPin size={15}/></span><span><small>BASED IN</small><b>{resume.location}</b></span></div></div><div className="social-box"><span className="detail-label">FIND ME ONLINE</span><div><a href="#profile/linkedin" aria-label="LinkedIn profile page"><Linkedin size={17}/></a><a href="#profile/github" aria-label="GitHub profile page"><Github size={17}/></a></div></div></Reveal><Reveal className="contact-form-card"><Kicker>A NOTE, AN IDEA, A HELLO</Kicker><h3>Tell me what you’re<br/><span>thinking about.</span></h3><form onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);const subject=String(data.get('subject')||'Hello');const body=`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;const next=`mailto:${resume.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;setMailto(next);setSubmitted(true);window.location.href=next;}}>{!submitted?<><div className="form-row"><label>Your name<input required name="name" placeholder="What should I call you?" autoComplete="name"/></label><label>Email address<input required name="email" type="email" placeholder="you@example.com" autoComplete="email"/></label></div><label>What’s this about?<div className="select-wrap"><select name="subject" defaultValue=""><option value="" disabled>Pick a topic</option><option>Let’s build something</option><option>A project question</option><option>Just saying hello</option></select><ChevronDown size={14}/></div></label><label>Your message<textarea required name="message" rows={4} placeholder="A little about what you have in mind…"/></label><button className="submit-button" type="submit">Open email to send <Send size={14}/></button><small className="form-note">Your email app will open with your note ready to send.</small></>:<div className="form-success"><span><Check/></span><b>Your note is ready.</b><p>Your email app will open with your message addressed to Kushiram.</p><a href={mailto} className="form-mail-link">Open email again</a><button type="button" onClick={()=>setSubmitted(false)}>Write another</button></div>}</form></Reveal></div><div className="contact-foot"><span>IDEA → CONVERSATION → SOMETHING GOOD</span><a href={`mailto:${resume.email}`}>PREFER EMAIL? WRITE DIRECTLY <ArrowUpRight size={12}/></a></div></div></section>

    <section className="social-profiles section-pad" id="social"><div className="section-shell"><div className="social-profiles-heading"><div><Kicker>AROUND THE WEB</Kicker><h2>Work in progress,<br/><span>out in the open.</span></h2></div><p>Explore my professional profile, code repositories, and problem-solving practice.</p></div><div className="social-profile-grid"><a href="#profile/linkedin" className="social-profile-card linkedin-social-card"><span className="social-card-icon"><Linkedin size={24}/></span><span className="social-card-label">PROFESSIONAL PROFILE</span><h3>LinkedIn</h3><p>Experience, education, and the engineering work I’m growing through.</p><span className="social-card-bottom">VIEW PROFILE <ArrowUpRight size={16}/></span></a><a href="#profile/github" className="social-profile-card github-social-card"><span className="social-card-icon"><Github size={24}/></span><span className="social-card-label">CODE & REPOSITORIES</span><h3>GitHub</h3><p>Projects, experiments, and the source code behind what I build.</p><span className="social-card-bottom">EXPLORE REPOSITORIES <ArrowUpRight size={16}/></span></a><a href="#profile/leetcode" className="social-profile-card leetcode-social-card"><span className="social-card-icon leetcode-icon"><Code2 size={24}/></span><span className="social-card-label">PROBLEM SOLVING</span><h3>LeetCode</h3><p>My practice profile for algorithms, data structures, and coding challenges.</p><span className="social-card-bottom">VIEW LEETCODE PROFILE <ArrowUpRight size={16}/></span></a></div></div></section>

    <footer className="footer"><div className="footer-cta"><div><Kicker>WHAT’S NEXT?</Kicker><h2>Let’s build<br/>something<br/><span>remarkable.</span></h2><p>From first idea to a thoughtful, working system — let’s make something useful.</p></div><a href="#contact" className="button">Start a conversation <ArrowUpRight size={14}/></a><div className="footer-cta-glow"/></div><div className="footer-main"><div className="footer-about"><a href="#home" className="brand"><span className="brand-mark">K</span><span><b>KUSHIRAM</b><small>SOFTWARE & AI ENGINEER</small></span></a><p>Building useful software, exploring intelligent systems, and always learning.</p><span className="footer-location"><MapPin size={12}/> {resume.location}</span><a href="#contact" className="footer-open"><i className="status-dot"/> OPEN TO A CONVERSATION</a></div><div className="footer-column"><span>EXPLORE</span><div><a href="#about">About</a><a href="#journey">Journey</a><a href="#skills">Expertise</a><a href="#projects">Projects</a><a href="#resume">Resume</a></div></div><div className="footer-column"><span>CONNECT</span><div><a href={`mailto:${resume.email}`}>Email <ArrowUpRight size={11}/></a><a href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={11}/></a><a href="#contact">Contact <ArrowUpRight size={11}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} KUSHIRAM</span><span>MADE WITH CURIOSITY & CARE</span><a href="#home">BACK TO THE TOP ↑</a></div></div></footer>
  </motion.main></>;
}


