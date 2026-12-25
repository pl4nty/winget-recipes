export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlDanial',
		repo: 'cloc',
	},
	urls: ['https://github.com/AlDanial/cloc/releases/download/v{version}/cloc-{version}.exe'],
});
