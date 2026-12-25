export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'louisboii747',
		repo: 'HardwareMon',
	},
	urls: [
		'https://github.com/louisboii747/HardwareMon/releases/download/v{version}/HardwareMon-v{version}.exe',
	],
});
