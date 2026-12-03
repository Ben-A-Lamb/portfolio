// Central place for portfolio content. Edit this file to update the site.
import type { ImageMetadata } from 'astro';
import me from '../assets/me.png';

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
		'Write a short introduction here: who you are, what you work on, and what you care about.',
		'Add a second paragraph about your background, interests, or what you are looking for next.',
	],
	email: 'benandrewlamb@gmail.com',
	links: [
		{ label: 'GitHub', href: 'https://github.com/' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/ben-a-lamb/'},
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
		title: 'MComp Computer Science with Artificial Intelligence',
		org: 'University of Sheffield',
		start: '2024',
		summary: 'Modules or areas you have enjoyed, a dissertation topic, or what you are focusing on.',
		href: 'https://www.sheffield.ac.uk/',
	},
	{
		kind: 'Internship',
		title: 'Intern',
		org: 'Tekh',
		start: '2026',
		end: '2026',
		summary: 'One or two lines on what you built or worked on there, and what you took away from it.',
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
		title: 'Project One',
		year: '2026',
		description: 'A couple of sentences on what it does, who it is for, and what was interesting about building it.',
		stack: ['TypeScript', 'Astro'],
		href: '#',
	},
	{
		title: 'Project Two',
		year: '2025',
		description: 'A couple of sentences on what it does and what was interesting about building it.',
		stack: ['Python'],
		href: '#',
	},
	{
		title: 'Project Three',
		year: '2024',
		description: 'A couple of sentences on what it does and what was interesting about building it.',
		stack: ['React', 'Node.js'],
	},
];
