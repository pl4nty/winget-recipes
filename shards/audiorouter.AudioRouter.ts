export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrDesjardins',
		repo: 'audiorouter',
		method: 'api-sort',
		kind: 'all',
		assetRegex: /^[\w.-]*(?:setup|x64)[\w.-]*\.exe$/i,
		perPage: 100,
	},
});
