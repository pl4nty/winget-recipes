export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ephemeral-AI-Lab',
		repo: 'ephemeral-sandbox',
	},
	urls: [
		'https://github.com/Ephemeral-AI-Lab/ephemeral-sandbox/releases/download/v{version}/ephemeral-sandbox-windows-amd64.zip',
	],
});
