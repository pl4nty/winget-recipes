export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fredserva',
		repo: 'birdskitchen',
	},
	urls: [
		'https://github.com/fredserva/birdskitchen/releases/download/{github.rawTag}/Birds-Kitchen-Setup-{version}.exe',
	],
});
