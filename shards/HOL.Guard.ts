export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://hol.org/api/guard/desktop/download?platform=windows'],
		regex: /filename%3DHOL-Guard-Desktop-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://hol.org/api/guard/desktop/download?platform=windows&version={version}'],
	releaseNotes: {
		releaseNotesUrl: 'https://hol.org/guard',
	},
});
