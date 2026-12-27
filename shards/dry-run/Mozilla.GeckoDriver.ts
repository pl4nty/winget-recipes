export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mozilla',
		repo: 'geckodriver',
	},
	urls: [
		'https://github.com/mozilla/geckodriver/releases/download/v{version}/geckodriver-v{version}-win32.zip',
		'https://github.com/mozilla/geckodriver/releases/download/v{version}/geckodriver-v{version}-win64.zip',
		'https://github.com/mozilla/geckodriver/releases/download/v{version}/geckodriver-v{version}-win-aarch64.zip',
	],
});
