export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zadjii',
		repo: 'CmdPalExtensions',
		method: 'api-sort',
		tagRegex: /^hackernews\/v/,
		assetRegex: /^HackerNewsExtension_[\d.]+_x64\.msix$/i,
		kind: 'prerelease',
	},
});
