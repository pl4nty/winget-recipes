export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CrackenReleased',
		repo: 'boarderless.app_MCP',
	},
	urls: [
		'https://github.com/CrackenReleased/boarderless.app_MCP/releases/download/v{version}/Boarderless.MCP_{version}_x64-setup.exe',
	],
});
