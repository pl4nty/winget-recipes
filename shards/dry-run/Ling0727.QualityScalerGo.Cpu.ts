export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ling0727-ai',
		repo: 'qs-go-website',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/Ling0727-ai/qs-go-website/releases/download/v{version}/QualityScaler-Go-{version}-onnx-cpu-win-amd64-wails-setup.exe',
	],
});
