export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://megasoftware.net/history',
		regex: /\s*\d+\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.megasoftware.net/releases/MEGA_CC_{version}_win32_setup.exe',
		'https://www.megasoftware.net/releases/MEGA_CC_{version}_win64_setup.exe',
	],
});
