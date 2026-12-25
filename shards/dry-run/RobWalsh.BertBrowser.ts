export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robgwalsh',
		repo: 'bertbrowser',
	},
	urls: [
		'https://github.com/robgwalsh/bertbrowser/releases/download/v{version}/BertBrowser-win-Setup.exe',
	],
});
