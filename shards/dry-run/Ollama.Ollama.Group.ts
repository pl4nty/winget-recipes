export default {
	'Ollama.Ollama': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ollama',
			repo: 'ollama',
		},
		urls: ['https://github.com/ollama/ollama/releases/download/v{version}/OllamaSetup.exe'],
	}),
	'Ollama.Ollama.Portable': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ollama',
			repo: 'ollama',
		},
		urls: [
			'https://github.com/ollama/ollama/releases/download/v{version}/ollama-windows-amd64.zip',
			'https://github.com/ollama/ollama/releases/download/v{version}/ollama-windows-arm64.zip',
		],
	}),
};
