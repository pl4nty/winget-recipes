export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'digiteqautomotive',
		repo: 'dqview',
		method: 'api-sort',
		assetRegex: /^(?:DQView\-\d+\.\d+\.\d+\.exe)$/i,
	},
});
