export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ggml-org',
		repo: 'Llama-Windows',
	},
	urls: [
		'https://github.com/ggml-org/Llama-Windows/releases/download/v{version}/LlamaApp_{version}.0_x64.msix',
		'https://github.com/ggml-org/Llama-Windows/releases/download/v{version}/LlamaApp_{version}.0_arm64.msix',
	],
});
