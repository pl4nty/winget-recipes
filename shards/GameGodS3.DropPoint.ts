export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GameGodS3',
		repo: 'DropPoint',
	},
	urls: [
		'https://github.com/GameGodS3/DropPoint/releases/download/{github.rawTag}/DropPoint-Setup-{version}.exe',
	],
});
