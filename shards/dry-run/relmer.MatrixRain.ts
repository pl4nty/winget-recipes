export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'relmer',
		repo: 'MatrixRain',
	},
	urls: [
		'https://github.com/relmer/MatrixRain/releases/download/v{version}/MatrixRain.exe',
		'https://github.com/relmer/MatrixRain/releases/download/v{version}/MatrixRain-ARM64.exe',
	],
});
