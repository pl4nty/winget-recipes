export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zadjii',
		repo: 'CmdPalExtensions',
		method: 'api-sort',
		tagRegex: /^mastodon\/v/,
		assetRegex: /^MastodonExtension_[\d.]+_x64\.msix$/i,
	},
});
