export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nireus79',
		repo: 'Socrates-ai',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Nireus79/Socrates-ai/releases/download/v{version}/socrates-v{version}-windows-amd64.zip',
	],
});
