export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AIWander',
		repo: 'AI-Hands',
		method: 'api-latest',
		assetRegex: /^hands-v[\w.-]+\.exe$/,
	},
});
