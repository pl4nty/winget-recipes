export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yong076',
		repo: 'agent-cat-releases',
		method: 'api-sort',
		assetRegex: /^AgentCat-[\d.]+-windows-(?:x64|arm64)-setup\.exe$/i,
	},
});
