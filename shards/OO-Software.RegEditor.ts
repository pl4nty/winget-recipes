export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oo-software.com/en/ooregeditor',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		'https://package.oo-software.com/winget/regeditor/{version}/ooregeditor_{version}_x86.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.oo-software.com/en/ooregeditor/changelog',
	},
});
