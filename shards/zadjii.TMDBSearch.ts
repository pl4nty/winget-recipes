export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zadjii',
		repo: 'CmdPalExtensions',
		method: 'api-sort',
		tagRegex: /^tmdb\/v/,
		assetRegex: /^TmdbExtension_[\d.]+_x64\.msix$/i,
		kind: 'prerelease',
	},
});
