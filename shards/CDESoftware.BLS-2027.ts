export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://static.cdesoftware.com/bls2027/update.txt',
		regex: /(?<link>https?:[^"'\s<>]*?BLS2027INSTALLER\.EXE)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://downloads.cdesoftware.com/bls2027/VersionHistory.txt',
	},
});
