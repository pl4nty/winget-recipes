export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebits',
		repo: 'Waifu2x-GUI',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
