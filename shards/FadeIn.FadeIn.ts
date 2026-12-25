export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.fadeinpro.com/download/demo/fadein-windows-demo.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.fadeinpro.com/download/demo/fadein-windows-demo.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.fadeinpro.com/page.pl?content=version_notes',
	},
	replace: true,
});
