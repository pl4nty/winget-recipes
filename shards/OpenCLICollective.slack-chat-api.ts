export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'slack-chat-api',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
