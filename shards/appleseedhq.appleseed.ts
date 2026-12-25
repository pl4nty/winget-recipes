export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'appleseedhq',
		repo: 'appleseed',
		method: 'api-latest',
		assetRegex: /^appleseed-.*-win64-vc141\.zip$/i,
	},
});
