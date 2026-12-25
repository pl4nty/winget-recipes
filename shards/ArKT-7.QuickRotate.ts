export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ArKT-7',
		repo: 'QuickRotate',
	},
	urls: ['https://github.com/ArKT-7/QuickRotate/releases/download/{github.rawTag}/QuickRotate.exe'],
});
