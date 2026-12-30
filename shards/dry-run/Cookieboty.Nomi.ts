export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nomi-agents',
		repo: 'nomi',
	},
	urls: [
		'https://github.com/nomi-agents/nomi/releases/download/v{version}/Nomi-Setup-{version}.exe',
	],
});
