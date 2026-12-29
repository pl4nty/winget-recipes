export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://static.cdesoftware.com/bls2027/mbd2027update.txt',
		regex: /(?<link>https?:[^"'\s<>]*?MBD2027INSTALLER\.EXE)/i,
	},
	urls: ['{captures.link}'],
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://downloads.cdesoftware.com/bls2027/MBD2027VersionHistory.txt',
	},
});
