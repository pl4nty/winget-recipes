export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SourMesen',
		repo: 'Mesen-S',
	},
	urls: [
		'https://github.com/SourMesen/Mesen-S/releases/download/{github.rawTag}/Mesen-S.{version}.zip',
	],
});
