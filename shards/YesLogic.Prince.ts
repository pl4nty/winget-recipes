export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.princexml.com/download/',
		regex: /href="\/download\/(\d+)\/"/i,
	},
	urls: [
		'https://www.princexml.com/download/prince-{version}-win64.msi',
		'https://www.princexml.com/download/prince-{version}-win-arm64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.princexml.com/releases/{version}/',
	},
});
