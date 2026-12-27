export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CosineAI',
		repo: 'cli',
		method: 'api-list',
		tagRegex: /^(?=\d)/,
		kind: 'all',
	},
	urls: ['https://github.com/CosineAI/cli/releases/download/{version}/cos-windows-amd64.zip'],
});
