export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0x192',
		repo: 'universal-android-debloater',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
