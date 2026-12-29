export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'comnote-max',
		repo: 'smarcivaZIP',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
