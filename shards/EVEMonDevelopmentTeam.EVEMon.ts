export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mgoeppner',
		repo: 'evemon',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
