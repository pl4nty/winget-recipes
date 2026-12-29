export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kurtzimmermann.com/downhd_en.html',
		regex: /<strong>Version (\d+\.\d+)\s*<\/strong>/i,
	},
	urls: [
		{
			url: 'https://kurtzimmermann.com/files/HDCleaner.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://kurtzimmermann.com/downhd_en.html',
	},
	replace: true,
});
