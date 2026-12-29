export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.lopesoft.com/fmtools/FileMenuTools-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.lopesoft.com/fmtools/FileMenuTools-setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.lopesoft.com/index.php/en/filemenutools-en/changelog',
	},
	replace: true,
});
