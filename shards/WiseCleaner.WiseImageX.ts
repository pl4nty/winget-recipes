export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-imagex',
		],
		regex: /\/soft\/WiseImageX_(\d+\.\d+\.\d+)\.(?<build>\d+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://downloads.wisecleaner.com/soft/WiseImageX_{version}.{captures.build}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.wisecleaner.com/blog_sort_31.html',
	},
});
