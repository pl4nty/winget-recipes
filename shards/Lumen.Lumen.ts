export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://lumen.movie/download/',
		regex: /\/downloads\/(\d+(?:\.\d+)+)\/Lumen-\1-Setup-x64\.exe/i,
	},
	urls: ['https://dl.lumen.movie/downloads/{version}/Lumen-{version}-Setup-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://lumen.movie/changelog/#{version}',
	},
});
