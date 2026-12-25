export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lorenzo-cingano',
		repo: 'wtop',
	},
	urls: ['https://github.com/lorenzo-cingano/wtop/releases/download/{github.rawTag}/wtop.exe'],
});
