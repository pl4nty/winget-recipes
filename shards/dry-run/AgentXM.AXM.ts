export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agentxm',
		repo: 'axm',
		method: 'api-sort',
		tagRegex: /^cli-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/agentxm/axm/releases/download/{github.rawTag}/axm-windows-x64.exe',
	],
});
