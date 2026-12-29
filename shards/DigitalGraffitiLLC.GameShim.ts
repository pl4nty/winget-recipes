export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shoemael',
		repo: 'gameshim',
	},
	urls: [
		'https://github.com/shoemael/gameshim/releases/download/v{version}/GameShim-Setup-{version}-x64.exe',
	],
});
