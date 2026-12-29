export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zadjii',
		repo: 'CmdPalExtensions',
		method: 'api-sort',
		tagRegex: /^icons\/v/,
		assetRegex: /^SegoeIconsExtension_[\d.]+_x64\.msix$/i,
		kind: 'prerelease',
	},
	version: '{version}.0',
});
