export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xyneris-tech',
		repo: 'ZNinja',
	},
	urls: [
		'https://github.com/Xyneris-tech/ZNinja/releases/download/{github.rawTag}/ZNinja-Setup-{version}.exe',
	],
});
