export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'multica-ai',
		repo: 'multica',
	},
	urls: [
		'https://github.com/multica-ai/multica/releases/download/v{version}/multica-cli-{version}-windows-amd64.zip',
		'https://github.com/multica-ai/multica/releases/download/v{version}/multica-cli-{version}-windows-arm64.zip',
	],
});
