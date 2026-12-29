export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oo-software.com/de/oodiskstat/changelog',
		regex: /\)\.\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://package.oo-software.com/winget/diskstat/{version}/oodiskstat_{version}_deu_x64.exe',
		'https://package.oo-software.com/winget/diskstat/{version}/oodiskstat_{version}_eng_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.oo-software.com/en/oodiskstat/changelog',
	},
});
