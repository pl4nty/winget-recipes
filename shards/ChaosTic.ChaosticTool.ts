export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chaos-Tic',
		repo: 'Chaostic-Tool',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/Chaos-Tic/Chaostic-Tool/releases/download/v{version}/ChaosticTool-Setup-{version}-windows-x64.exe',
		'https://github.com/Chaos-Tic/Chaostic-Tool/releases/download/v{version}/ChaosticTool-Setup-{version}-windows-arm64.exe',
	],
});
