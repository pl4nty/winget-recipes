export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '86Box',
		repo: '86Box',
		method: 'api-list',
		assetRegex: /^86Box-Windows-64-b\d+\.zip$/i,
	},
});
