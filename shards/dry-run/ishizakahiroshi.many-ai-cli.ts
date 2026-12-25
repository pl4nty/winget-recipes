export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ishizakahiroshi',
		repo: 'many-ai-cli',
	},
	urls: [
		'https://github.com/ishizakahiroshi/many-ai-cli/releases/download/v{version}/many-ai-cli-{version}-windows-x64.zip',
	],
});
