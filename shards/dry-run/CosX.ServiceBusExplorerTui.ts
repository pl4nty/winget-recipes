export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CosX',
		repo: 'service-bus-explorer-tui',
	},
	urls: [
		'https://github.com/CosX/service-bus-explorer-tui/releases/download/v{version}/service-bus-explorer-tui-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
