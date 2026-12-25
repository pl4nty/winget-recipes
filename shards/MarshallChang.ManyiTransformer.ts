export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MarshallChang',
		repo: 'Manyi-transformer',
	},
	urls: [
		'https://github.com/MarshallChang/Manyi-transformer/releases/download/{github.rawTag}/Manyi-Transformer-Setup-{version}.exe',
	],
});
