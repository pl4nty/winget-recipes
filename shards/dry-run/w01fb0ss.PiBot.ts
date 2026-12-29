export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pibotspace',
		repo: 'PiBot',
	},
	urls: [
		'https://github.com/pibotspace/PiBot/releases/download/v{version}/PiBot-{version}-win-x64.exe',
	],
});
