export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stacks-task-manager',
		repo: 'stacks',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
