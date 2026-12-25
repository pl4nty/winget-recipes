export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Daydreamer-riri',
		repo: 'CmdPal-WebSearchShortcut',
		tagRegex: /^CmdPal-?/,
	},
	version: '{version}.0',
	urls: [
		'https://github.com/Daydreamer-riri/CmdPal-WebSearchShortcut/releases/download/{github.rawTag}/Riri.WebSearchShortcut_{version}.0_arm64.msix',
		'https://github.com/Daydreamer-riri/CmdPal-WebSearchShortcut/releases/download/{github.rawTag}/Riri.WebSearchShortcut_{version}.0_x64.msix',
	],
});
