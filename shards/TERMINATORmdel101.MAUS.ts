export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TERMINATORmdel101',
		repo: 'MAUS',
	},
	urls: [
		'https://github.com/TERMINATORmdel101/MAUS/releases/download/{version}/MAUS-{version}-installation.exe',
	],
});
