export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://license.liquidfiles.com/download/clients.json',
		regex: /windows_cli\/LiquidFilesCLI-Portable-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://updates.liquidfiles.com/clients/windows_cli/LiquidFilesCLI-Portable-{version}.zip',
	],
});
