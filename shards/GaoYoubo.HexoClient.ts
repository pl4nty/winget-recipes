export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gaoyoubo',
		repo: 'hexo-client',
	},
	urls: [
		'https://github.com/gaoyoubo/hexo-client/releases/download/{github.rawTag}/HexoClient-Setup-{version}.exe',
	],
});
