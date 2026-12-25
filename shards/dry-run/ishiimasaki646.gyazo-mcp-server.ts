export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ishii-masaki-646',
		repo: 'gyazo-mcp-server',
	},
	urls: [
		'https://github.com/ishii-masaki-646/gyazo-mcp-server/releases/download/v{version}/gyazo-mcp-server-x86_64-pc-windows-msvc.zip',
	],
});
