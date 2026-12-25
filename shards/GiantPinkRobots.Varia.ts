export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'giantpinkrobots',
		repo: 'varia',
	},
	urls: [
		'https://github.com/giantpinkrobots/varia/releases/download/{github.rawTag}/varia-windows-setup-amd64.exe',
	],
});
