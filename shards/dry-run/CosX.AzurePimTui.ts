export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CosX',
		repo: 'azure-pim-tui',
	},
	urls: [
		'https://github.com/CosX/azure-pim-tui/releases/download/v{version}/azure-pim-tui-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
