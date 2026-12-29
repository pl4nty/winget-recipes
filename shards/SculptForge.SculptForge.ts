export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'islandmed',
		repo: 'SculptForge',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
