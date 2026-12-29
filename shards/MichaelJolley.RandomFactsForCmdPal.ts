export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michaeljolley',
		repo: 'CmdPalExtensions',
		method: 'api-list',
		tagRegex: /^facts\/v/,
	},
	urls: [
		'https://github.com/michaeljolley/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalRandomFactsExtension_{version}.0_x64.msix',
		'https://github.com/michaeljolley/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalRandomFactsExtension_{version}.0_ARM64.msix',
	],
});
