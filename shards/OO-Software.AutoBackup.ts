export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oo-software.com/en/autobackup-sync-files/changelog',
		regex: /<h4[^>]*>(?<version>\d+\.\d+\.\d+) (?:–|&#8211;) released/i,
	},
	urls: [
		'https://package.oo-software.com/winget/autobackup/{version}/ooautobackup_{version}_x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.oo-software.com/en/autobackup-sync-files/changelog',
	},
});
