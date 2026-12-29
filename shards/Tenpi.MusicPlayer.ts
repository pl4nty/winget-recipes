export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebits',
		repo: 'Music-Player',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
