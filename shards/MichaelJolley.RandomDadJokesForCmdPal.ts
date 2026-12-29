export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michaeljolley',
		repo: 'CmdPalExtensions',
		method: 'api-list',
		tagRegex: /^dadjokes\/v/,
		assetRegex: /^CmdPalRandomDadJokeExtension_.*\.msix$/i,
	},
});
