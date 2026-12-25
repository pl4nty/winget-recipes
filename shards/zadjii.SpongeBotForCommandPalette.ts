export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zadjii',
		repo: 'CmdPalExtensions',
		method: 'api-sort',
		tagRegex: /^sponge\/v/,
		assetRegex: /^SpongeBotExtension_[\d.]+_x64\.msix$/i,
	},
	version: '{version}.0',
});
