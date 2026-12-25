export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CodeBerserkers888',
		repo: 'DxGPT-AI',
	},
	urls: [
		'https://github.com/CodeBerserkers888/DxGPT-AI/releases/download/v{version}/DxGPT-Ai.Setup.{version}-x64.exe',
	],
});
