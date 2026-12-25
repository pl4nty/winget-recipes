export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'paimonchan',
		repo: 'paimon-mcp-fetch',
	},
	urls: [
		'https://github.com/paimonchan/paimon-mcp-fetch/releases/download/v{version}/paimon-mcp-fetch-windows-amd64.exe',
	],
});
