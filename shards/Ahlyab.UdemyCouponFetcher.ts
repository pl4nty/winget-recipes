export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ahlyab',
		repo: 'UCF',
	},
	urls: ['https://github.com/Ahlyab/UCF/releases/download/{github.rawTag}/UCF.exe'],
});
