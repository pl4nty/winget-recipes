export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ollama',
		repo: 'ollama',
	},
	urls: ['https://github.com/ollama/ollama/releases/download/v{version}/OllamaSetup.exe'],
});
