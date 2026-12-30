export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrDesjardins',
		repo: 'audiorouter',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^[\w.-]*(?:setup|x64)[\w.-]*\.exe$/i,
		perPage: 100,
	},
});
