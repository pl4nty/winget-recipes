export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DiekoMA',
		repo: 'AnilistExt',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^AnilistExt-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:Anilist-Setup-\d+(?:[._]\d+)*-x64\.exe|Anilist-Setup-\d+(?:[._]\d+)*-arm64\.exe)$/i,
		perPage: 100,
	},
});
