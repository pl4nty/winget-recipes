export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'liphvf',
		repo: 'FurLab',
	},
	urls: ['https://github.com/liphvf/FurLab/releases/download/{github.rawTag}/fur.exe'],
});
