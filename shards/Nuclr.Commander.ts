export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nuclr.dev/download',
		regex: /="dl-meta">v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.nuclr.dev/nuclrdev/commander/v{version}/nuclr-{version}-windows-x64-setup.exe',
	],
});
