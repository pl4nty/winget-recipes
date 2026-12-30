export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xcasca.com/en/update-history/desktop',
		regex: /<h2 class="xc-body1">(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://cdn.netsarang.net/1bd8fb31/Xcasca-{version}-Setup.exe'],
	releaseNotes: { releaseNotesUrl: 'https://www.xcasca.com/en/update-history/desktop' },
});
