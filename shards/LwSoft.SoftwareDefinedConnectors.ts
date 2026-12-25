export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.lw-sdc.com/?page_id=79',
		regex: /uploads\/SDC_(\d+\.\d+)x64_setup\.zip/i,
	},
	urls: [
		{
			url: 'https://www.lw-sdc.com/wp-content/uploads/SDC_{version}x64_setup.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.lw-sdc.com/?page_id=79',
	},
});
