export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bogdan-calapod',
		repo: 'pdq-cli',
	},
	urls: [
		'https://github.com/bogdan-calapod/pdq-cli/releases/download/v{version}/pdq-windows-x64.exe',
	],
});
