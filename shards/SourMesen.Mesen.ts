export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SourMesen',
		repo: 'Mesen',
	},
	urls: [
		'https://github.com/SourMesen/Mesen/releases/download/{github.rawTag}/Mesen.{version}.zip',
	],
});
