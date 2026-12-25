export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feliperun',
		repo: 'eai',
	},
	urls: [
		'https://github.com/feliperun/eai/releases/download/v{version}/eai-windows-amd64.zip',
		'https://github.com/feliperun/eai/releases/download/v{version}/eai-windows-arm64.zip',
	],
});
