export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chatasweetie',
		repo: 'CmdPalExtensionDrWhoQuotes',
		tagRegex: /^CmdPalExtensionDrWhoQuotes-v/,
	},
	urls: [
		'https://github.com/chatasweetie/CmdPalExtensionDrWhoQuotes/releases/download/{github.rawTag}/CmdPalExtensionDrWhoQuotes-Setup-{version}-arm64.exe',
		'https://github.com/chatasweetie/CmdPalExtensionDrWhoQuotes/releases/download/{github.rawTag}/CmdPalExtensionDrWhoQuotes-Setup-{version}-x64.exe',
	],
});
