export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fwdai',
		repo: 'rowel',
	},
	urls: [
		'https://github.com/fwdai/rowel/releases/download/v{version}/Swifty-Setup-{version}.exe',
	],
});
