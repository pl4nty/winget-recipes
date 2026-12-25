export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'murray17',
		repo: 'rovai-ai',
	},
	urls: [
		'https://github.com/murray17/rovai-ai/releases/download/v{version}/Rovai-AI-{version}-x64.exe',
	],
});
