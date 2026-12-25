export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ej-technologies.com/jprofiler/changelog',
		regex: /id="(?<version>15(?:\.\d+)+)"/i,
	},
	urls: ['https://download.ej-technologies.com/jprofiler/jprofiler_windows-x64_{version|.|_}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ej-technologies.com/jprofiler/changelog#{captures.version}',
	},
});
