// Central place for portfolio content. Edit this file to update the site.
import type { ImageMetadata } from 'astro';
import me from '../assets/img/me.png';
import torcs from '../assets/img/torcs.jpg';
import sidequest from '../assets/img/sidequest.jpg';
import whisperChain from '../assets/img/whisper-chain.jpg';

export const site = {
	name: 'Ben Lamb',
	role: 'Student @ The University of Sheffield',
	// Your photo, shown next to your name in the header. Until it's set, your initials show instead.
	// Put a square-ish photo in src/assets/ and import it at the top of this file:
	//   import me from '../assets/me.jpg';
	// then replace `undefined` below with `me`.
	avatar: me as ImageMetadata | undefined,
	// One or two sentences, written like you'd say them. This is the first thing people read.
	intro: 'I write software and care about the details. Replace this with a sentence or two about what you make and why.',
	// What you're doing right now: a job, a side project, or what you're looking for.
	now: [
		'Researching how world models can improve generalisation in graph neural networks',
		'Exploring applications of reinforcement learning in physics scenarios'
	],
	// The "Me" section.
	about: [
		'I am a third-year computer science student at the University of Sheffield, passionate about AI and software engineering.',
		'Experienced in reinforcement learning, building data pipelines, API integrations and desktop/web applications in Python and Java, with an interest in AI and its applications within industry.',
		'Researching reinforcement learning, GNNs and world-models, with a focus on improving generalisation in AI systems.',
	],
	email: 'benandrewlamb@gmail.com',
	links: [
		{ label: 'GitHub', href: 'https://github.com/' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/ben-a-lamb/'},
		{ label: 'Devpost', href: 'https://devpost.com/Ben-A-Lamb' }
	],
};

// --- Background: education and experience on one timeline, most recent first ----
//
// Mix any kinds here: a degree, internships, placements, part-time roles,
// societies, hackathons. The years below are placeholders; fill in your own.

export interface BackgroundEntry {
	/** Shown as a small label beside the dates, e.g. 'Education', 'Internship'. */
	kind: string;
	/** The degree or job title. */
	title: string;
	/** The university or company. */
	org: string;
	/** e.g. '2023'. */
	start: string;
	/** e.g. '2025'. Leave out for something ongoing; it shows as "Now". */
	end?: string;
	summary: string;
	href?: string;
}

export const background: BackgroundEntry[] = [
	{
		kind: 'Education',
		title: 'MComp Computer Science with Artificial Intelligence (incl. Year in Industry)',
		org: 'University of Sheffield',
		start: '2024',
		summary: 'Currently studying advanced topics in AI and machine learning, with a focus on reinforcement learning and graph neural networks.',
		href: 'https://www.sheffield.ac.uk/',
	},
	{
		kind: 'Internship',
		title: 'Intern',
		org: 'Tekh',
		start: '2026',
		end: '2026',
		summary: 'Reviewed business processes and how AI could be integrated to improve efficiency.',
		href: 'https://tekh.co.uk/',
	},
];

// --- Projects: things you've built, shown with screenshots --------------------
//
// To add a screenshot, put the file in src/assets/projects/ and import it here:
//
//   import myProjectShot from '../assets/projects/my-project.png';
//   ...
//   { title: 'My Project', image: myProjectShot, imageAlt: 'The dashboard view', ... }
//
// Astro resizes and compresses it at build time. Landscape images around 16:10 fit best.
// Projects without an image show a placeholder frame.

export interface Project {
	title: string;
	year: string;
	description: string;
	stack: string[];
	/** Where the project links to: a live site, a write-up, or the repo. */
	href?: string;
	image?: ImageMetadata;
	/** Describe what the screenshot shows, for screen readers. */
	imageAlt?: string;
}

export const projects: Project[] = [
	{
		title: 'Autonomous Racing Agent',
		year: '2026',
		description: 'Built an autonomous racing agent using reinforcement learning, specifically QR-SAC, to navigate complex tracks efficiently.',
		stack: ['Python', 'PyTorch', 'Reinforcement Learning', 'QR-SAC'],
		image: torcs,
		imageAlt: 'Screenshot of the autonomous racing agent in TORCS.',
		href: '#',
	},
	{
		title: 'whisper-chain',
		year: '2026',
		description: 'Built a revision web app built around the telephone game utilising Mastra for HackSheffield11. Won MLH best use of Mastra.',
		stack: ['Python'],
		image: whisperChain,
		imageAlt: 'Screenshot of the whisper-chain project',
		href: 'https://devpost.com/software/whisper-chain',
	},
	{
		title: 'sidequest.',
		year: '2026',
		description: 'A couple of sentences on what it does and what was interesting about building it.',
		stack: ['React', 'Node.js'],
		image: sidequest,
		imageAlt: 'Screenshot of the sidequest. project',
		href: 'https://devpost.com/software/sidequest-1sfapj',
	},
];
