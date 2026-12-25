export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://coderex.com/releases',
		regex: /\/releases\/(\d+(?:\.\d+)+)["/]/i,
	},
	urls: ['https://releases.coderex.com/{version}/Coderex-{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://coderex.com/releases/{version}',
	},
});
