export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chatasweetie',
		repo: 'CmdPalExtensions',
		tagRegex: /^CmdPalCatPetExtension-v/,
		method: 'api-sort',
	},
	urls: [
		'https://github.com/chatasweetie/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalCatPetExtension-Setup-{version}.exe',
	],
});
