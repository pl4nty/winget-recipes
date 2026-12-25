export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-toys',
		],
		regex: /\/soft\/WiseToysSetup\(beta\)_(\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://downloads.wisecleaner.com/soft/WiseToysSetup(beta)_{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
