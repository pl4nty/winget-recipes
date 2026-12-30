export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrDesjardins',
		repo: 'audiorouter',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^AudioRouter_[\d.]+_x64-setup\.exe$/i,
	},
});
