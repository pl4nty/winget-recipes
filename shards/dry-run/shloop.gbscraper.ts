export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shloop',
		repo: 'google-book-scraper',
	},
	urls: [
		'https://github.com/shloop/google-book-scraper/releases/download/v{version}/google-book-scraper-{version}-windows-x86-installer.exe',
		'https://github.com/shloop/google-book-scraper/releases/download/v{version}/google-book-scraper-{version}-windows-x64-installer.exe',
		'https://github.com/shloop/google-book-scraper/releases/download/v{version}/google-book-scraper-{version}-windows-arm64-installer.exe',
	],
});
