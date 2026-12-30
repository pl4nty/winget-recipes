export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://zuentec.de/en/ordna.html',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://zuentec.de/download/ORDNA-{version}-Setup.exe'],
	releaseNotes: { releaseNotesUrl: 'https://zuentec.de/en/changelog.html' },
});
