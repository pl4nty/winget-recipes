export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chatboxai',
		repo: 'chatbox',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
