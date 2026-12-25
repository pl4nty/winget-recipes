export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-ad-cleaner',
		],
		regex: /\/soft\/WADCleanerSetup_(?<version>\d+\.\d+\.\d+)\.(?<build>\d+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://downloads.wisecleaner.com/soft/WADCleanerSetup_{version}.{captures.build}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.wisecleaner.com/blog_sort_24.html',
	},
});
