export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dale0525',
		repo: 'SecondLoop',
		method: 'api-latest',
		assetRegex: /^SecondLoop-win\.msi$/,
	},
});
