export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DiekoMA',
		repo: 'AnilistExt',
		method: 'api-list',
		tagRegex: /^AnilistExt-v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
