export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ProbablyXS',
		repo: 'BackScene',
	},
	urls: ['https://github.com/ProbablyXS/BackScene/releases/download/{version}/BackScene.msi'],
});
