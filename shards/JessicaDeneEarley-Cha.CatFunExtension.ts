export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chatasweetie',
		repo: 'CmdPalExtensions',
		method: 'api-sort',
		tagRegex: /^CmdPalCatFunExtension-v/,
	},
	urls: [
		'https://github.com/chatasweetie/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalCatFunExtension-Setup-{version}.exe',
	],
});
