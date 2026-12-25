export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'a2aproject',
		repo: 'agentbridge',
		method: 'api-sort',
		tagRegex: /^agntcy-agentbridge-cli-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/a2aproject/agentbridge/releases/download/{github.rawTag}/agentbridge-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
