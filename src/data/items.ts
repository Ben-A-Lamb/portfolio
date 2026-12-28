// The little objects that pop out of the folders. A page picks three in its frontmatter:
//
//   items: [car, camera, bird]   (left, middle, right)
//
// To add one, draw it on a 48 x 48 canvas and give it a name here.
// Restart the dev server afterwards, or it won't recognise the new name.

const ink = '#26332a';
const silver = '#b9c4bc';
const paper = '#fbfdfb';
const green = '#51ba70';
const lavender = '#9b9ad7';
const plum = '#a676c9';
const yellow = '#f4c93a';
const water = '#6db3dc';
const red = '#e2493f';
const skin = '#e0a679';

export const items = {
	leaf: `
		<path fill="#2f8a4d" d="M24 47C10 35 7 19 24 1C41 19 38 35 24 47Z"/>
		<path fill="none" stroke="#8fd6a4" stroke-linecap="round" d="M24 8V46M24 20L16 14M24 20L32 14M24 29L14 22M24 29L34 22M24 38L16 32M24 38L32 32"/>`,
	sheet: `
		<path fill="${paper}" stroke="${silver}" d="M10 3H38V46H10Z"/>`,

	// Photography
	camera: `
		<path fill="#94a198" d="M16 13L19.5 6H28.5L32 13Z"/>
		<rect fill="${plum}" x="8" y="8" width="7" height="5" rx="1.5"/>
		<rect fill="${silver}" x="3" y="11" width="42" height="30" rx="4"/>
		<rect fill="${ink}" x="3" y="18" width="42" height="17"/>
		<rect fill="${paper}" x="36" y="13" width="5.5" height="3.5" rx="1"/>
		<circle fill="${silver}" cx="24" cy="26.5" r="11.5"/>
		<circle fill="${ink}" cx="24" cy="26.5" r="9"/>
		<circle fill="${lavender}" cx="24" cy="26.5" r="5.5"/>
		<circle fill="${paper}" cx="21.8" cy="24.2" r="1.7"/>`,
	car: `
		<path fill="${green}" d="M2.5 33V26C2.5 23 4.5 22 8 21.5L14 20.5L18.5 13.5C19.5 12 21 11.5 22.5 11.5H32C34 11.5 35.5 12 36.5 13.5L41 20.5C44 21 45.5 23 45.5 26V33C45.5 34.5 44.5 35 43.5 35H4.5C3.3 35 2.5 34.3 2.5 33Z"/>
		<path fill="#e6f3ea" d="M17.5 20.5L21.2 15H26.5V20.5ZM29 20.5V15H33L36.6 20.5Z"/>
		<rect fill="${yellow}" x="2.5" y="25" width="4" height="3.5" rx="1"/>
		<path stroke="#2f8a4d" stroke-width="1.5" stroke-linecap="round" d="M29.5 25H33"/>
		<circle fill="${ink}" cx="13" cy="35" r="6"/><circle fill="${silver}" cx="13" cy="35" r="2.8"/>
		<circle fill="${ink}" cx="35.5" cy="35" r="6"/><circle fill="${silver}" cx="35.5" cy="35" r="2.8"/>`,
	racecar: `
		<path fill="${ink}" d="M38 13.5H47.5V22H44.5V30H41V19H38Z"/>
		<circle fill="${yellow}" cx="22.5" cy="21.5" r="4.2"/>
		<path fill="${ink}" d="M18.4 20.6H22.5V23.2H18.7C18.3 22.4 18.2 21.5 18.4 20.6Z"/>
		<path fill="${red}" d="M1.5 32.5L14 26.5L18.5 24.5H26L28 16.5C28.8 15.3 31 15.3 32 16.5L41.5 26.5H45.5V36H5C2.5 36 1 34.5 1.5 32.5Z"/>
		<path fill="${paper}" d="M4.5 31L14 26.5L18.5 24.5H21L11 31Z"/>
		<circle fill="${paper}" cx="25" cy="30.5" r="3.6"/>
		<path stroke="${ink}" stroke-width="1.5" stroke-linecap="round" d="M25 28.8V32.2"/>
		<rect fill="${ink}" x="0" y="35" width="8" height="3" rx="1"/>
		<circle fill="${ink}" cx="13" cy="35" r="6.5"/><circle fill="${silver}" cx="13" cy="35" r="2.8"/>
		<circle fill="${ink}" cx="37" cy="34" r="7.5"/><circle fill="${silver}" cx="37" cy="34" r="3.2"/>`,
	bird: `
		<path fill="none" stroke="${yellow}" stroke-width="2" stroke-linecap="round" d="M19 37V44.5M25 37V44.5"/>
		<path fill="${yellow}" d="M10 13.5L2.5 17.5L10 20Z"/>
		<path fill="${plum}" d="M8.5 18C8.5 11 14 7 20 7C27 7 31 12 34 18L46 29L43 33.5L34 31C31 36.5 25 39.5 19.5 39C12 38 8 31 8.5 18Z"/>
		<path fill="#f3e8f8" d="M8.7 22C13 22 18 26 19 39C12 38 8.4 31 8.7 22Z"/>
		<path fill="#7b4c9f" d="M20 20C28 17 34 22 40 30.5C31 34 21 32 20 20Z"/>
		<circle fill="${ink}" cx="15.5" cy="15" r="1.9"/>`,

	// Hobbies
	waterpolo: `
		<g fill="none" stroke="${skin}" stroke-linecap="round" stroke-linejoin="round">
			<path stroke-width="5.5" d="M20 26.5L9.5 22L11.5 11"/>
			<path stroke-width="5" d="M33 27L41 31L46 28"/>
		</g>
		<path fill="${skin}" d="M24.5 18H30V23C34 23.2 36 25 35.5 28L33 41H20L17.5 29C16.8 25.5 19 23.3 24.5 23Z"/>
		<path fill="none" stroke="#b87748" stroke-width="1.2" stroke-linecap="round" d="M22 31.5C24 33 26 33 27.2 31.8C28.6 33 30.6 33 32.2 31.5"/>
		<circle fill="${skin}" cx="28" cy="13.5" r="7"/>
		<path fill="#3f78c2" d="M33.6 9.6C31.5 6 27.5 5.2 24.3 7C20.6 9 19.8 13.5 21.8 17.2C22.6 18.6 23.8 19.6 25.2 20.1L28.5 12.2Z"/>
		<circle fill="${paper}" cx="26.3" cy="14" r="2.3"/>
		<circle fill="${ink}" cx="32" cy="13.2" r="1"/>
		<circle fill="${yellow}" cx="11" cy="5" r="6.5"/>
		<path fill="none" stroke="${ink}" stroke-width="1" stroke-linecap="round" d="M5 7.2C8.5 6.8 13 4 14.6 -0.2M9 11C12.5 10 16 7.5 17.3 4.2"/>
		<path fill="${water}" d="M3 38C6.5 34 10 34 13.5 38S20.5 42 24 38S31 34 34.5 38S41.5 42 45 38C45 44 36 48 24 48S3 44 3 38Z"/>
		<path fill="none" stroke="#d3ecf9" stroke-width="1.6" stroke-linecap="round" d="M10 43C13 41 15 41 18 43M28 44C31 42 33 42 36 44"/>`,
	controller: `
		<path fill="${lavender}" d="M14 12H34C41 12 44 18 45.5 28C46.5 36 43.5 38.5 40.5 38C36.5 37.2 35.5 31 31.5 31H16.5C12.5 31 11.5 37.2 7.5 38C4.5 38.5 1.5 36 2.5 28C4 18 7 12 14 12Z"/>
		<path fill="${ink}" d="M13 16.5H16.5V20H20V23.5H16.5V27H13V23.5H9.5V20H13Z"/>
		<circle fill="${yellow}" cx="33.5" cy="17.8" r="2.2"/><circle fill="${green}" cx="33.5" cy="25.7" r="2.2"/>
		<circle fill="${paper}" cx="29.5" cy="21.7" r="2.2"/><circle fill="${ink}" cx="37.5" cy="21.7" r="2.2"/>`,
	code: `
		<rect fill="${ink}" stroke="${silver}" stroke-width="1.5" x="2.5" y="6.5" width="43" height="35" rx="3.5"/>
		<path fill="${silver}" d="M2.5 14.5V10C2.5 8 4 6.5 6 6.5H42C44 6.5 45.5 8 45.5 10V14.5Z"/>
		<circle fill="${plum}" cx="7.5" cy="10.6" r="1.6"/><circle fill="${yellow}" cx="12.5" cy="10.6" r="1.6"/><circle fill="#2f8a4d" cx="17.5" cy="10.6" r="1.6"/>
		<g fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
			<path stroke="${green}" d="M16 21.5L9.5 28L16 34.5M32 21.5L38.5 28L32 34.5"/><path stroke="${yellow}" d="M26.5 20L21.5 36"/>
		</g>`,

	// Freelance
	laptop: `
		<rect fill="${ink}" stroke="${silver}" stroke-width="2" x="7" y="8" width="34" height="25" rx="2.5"/>
		<g stroke-width="2.4" stroke-linecap="round"><path stroke="${lavender}" d="M12.5 14.5H21"/><path stroke="${yellow}" d="M16.5 20H31"/><path stroke="${green}" d="M16.5 25.5H26"/></g>
		<path fill="${silver}" d="M1.5 34H46.5L44.5 38.5C44.2 39.3 43.5 40 42.5 40H5.5C4.5 40 3.8 39.3 3.5 38.5Z"/>
		<path fill="#94a198" d="M19 34H29L28 36.3H20Z"/>`,
	chat: `
		<path fill="${lavender}" d="M9 7H39C42.5 7 45 9.5 45 13V27C45 30.5 42.5 33 39 33H22L12 42V33H9C5.5 33 3 30.5 3 27V13C3 9.5 5.5 7 9 7Z"/>
		<g fill="${paper}"><circle cx="14.5" cy="20" r="2.8"/><circle cx="24" cy="20" r="2.8"/><circle cx="33.5" cy="20" r="2.8"/></g>`,
	invoice: `
		<path fill="${paper}" stroke="${silver}" stroke-linejoin="round" d="M9 3H39V44L34 40.5L29 44L24 40.5L19 44L14 40.5L9 44Z"/>
		<path fill="none" stroke="${plum}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M21.5 9.5C20.5 7 15.5 7 15.5 11C15.5 13.5 16.5 15 14 18H22M13.5 13.5H19.5"/>
		<path stroke="${silver}" stroke-width="2" stroke-linecap="round" d="M27 10H34M27 15H34M14 24H34M14 29H34"/>
		<path stroke="${green}" stroke-width="3" stroke-linecap="round" d="M26 35H33.5"/>`,
};

export type ItemName = keyof typeof items;
export const itemNames = Object.keys(items) as [ItemName, ...ItemName[]];
export const defaultItems: ItemName[] = ['leaf', 'sheet', 'leaf'];
