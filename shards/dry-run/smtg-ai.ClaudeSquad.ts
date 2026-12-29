export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smtg-ai',
		repo: 'claude-squad',
	},
	urls: [
		'https://github.com/smtg-ai/claude-squad/releases/download/v{version}/claude-squad_{version}_windows_amd64.zip',
		'https://github.com/smtg-ai/claude-squad/releases/download/v{version}/claude-squad_{version}_windows_arm64.zip',
	],
});
