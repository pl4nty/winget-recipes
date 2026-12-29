export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://x.ai/cli/stable',
		regex: /([\d.]+)/i,
	},
	urls: [
		'https://x.ai/cli/grok-{version}-windows-x86_64.exe',
		'https://x.ai/cli/grok-{version}-windows-aarch64.exe',
	],
});
