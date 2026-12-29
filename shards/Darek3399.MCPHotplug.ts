export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Darek3399',
		repo: 'MCP-Hotplug',
	},
	urls: [
		'https://github.com/Darek3399/MCP-Hotplug/releases/download/{version}/MCP-Hotplug-Setup-{version}.exe',
	],
});
