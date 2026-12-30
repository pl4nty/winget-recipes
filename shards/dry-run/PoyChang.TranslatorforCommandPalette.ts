export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'poychang',
		repo: 'CmdPalTranslator',
		tagRegex: /^CmdPalTranslator-v/,
	},
	urls: [
		'https://github.com/poychang/CmdPalTranslator/releases/download/CmdPalTranslator-v{version}/CmdPalTranslator-Setup-{version}-x64.exe',
		'https://github.com/poychang/CmdPalTranslator/releases/download/CmdPalTranslator-v{version}/CmdPalTranslator-Setup-{version}-arm64.exe',
	],
});
