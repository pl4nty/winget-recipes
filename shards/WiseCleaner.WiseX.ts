export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wisex'],
		regex: /\/soft\/WiseX_(\d+\.\d+\.\d+)\.(?<build>\d+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://downloads.wisecleaner.com/soft/WiseX_{version}.{captures.build}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.wisecleaner.com/blog_sort_34.html',
	},
});
