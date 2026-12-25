export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DimonSmart',
		repo: 'OllamaChat',
	},
	urls: [
		'https://github.com/DimonSmart/OllamaChat/releases/download/{github.rawTag}/ollama-chat-win-x64-{version}.zip',
	],
});
