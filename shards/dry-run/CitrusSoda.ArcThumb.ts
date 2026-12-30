export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'citrussoda-com',
		repo: 'ArcThumb',
	},
	urls: [
		'https://github.com/citrussoda-com/ArcThumb/releases/download/{github.rawTag}/ArcThumb-Setup.exe',
	],
});
