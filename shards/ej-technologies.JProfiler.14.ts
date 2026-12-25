export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.ej-technologies.com/jprofiler/changelog',
		regex: /id="(14\.\d+\.\d+)"/i,
	},
	urls: ['https://download.ej-technologies.com/jprofiler/jprofiler_windows-x64_{version|.|_}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ej-technologies.com/jprofiler/changelog#{version}',
	},
});
