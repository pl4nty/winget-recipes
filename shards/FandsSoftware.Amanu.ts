export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gsamat',
		repo: 'amanu',
		method: 'api-list',
		tagRegex: /^windows-v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
