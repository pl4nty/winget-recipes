export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.myvoipapp.com/minisipphone/index.html',
		regex: /\/download\/msp\/msp_v(\d+)_setup\.exe/i,
	},
	version: 'V{version}',
	urls: [
		{
			url: 'https://www.myvoipapp.com/download/msp/msp_v{version}_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.myvoipapp.com/minisipphone/index.html',
	},
});
