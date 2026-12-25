export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EthanYoQ',
		repo: 'Invoice-Downloader',
	},
	urls: [
		'https://github.com/EthanYoQ/Invoice-Downloader/releases/download/v{version}/InvoiceFlowAI-v{version}-windows-x64-setup.exe',
	],
});
