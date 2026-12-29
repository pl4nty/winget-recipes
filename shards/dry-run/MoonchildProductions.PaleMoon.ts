export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.palemoon.org/releasenotes.shtml',
		regex: /><a\s*name="v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://rm-eu.palemoon.org/release/palemoon-{version}.win32.installer.exe',
		'https://rm-eu.palemoon.org/release/palemoon-{version}.win64.installer.exe',
	],
});
