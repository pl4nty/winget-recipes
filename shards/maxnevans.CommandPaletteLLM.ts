export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maxnevans',
		repo: 'CommandPaletteLLM',
	},
	urls: [
		'https://github.com/maxnevans/CommandPaletteLLM/releases/download/v{version}/CommandPaletteLLM-Setup-{version}-x64.exe',
		'https://github.com/maxnevans/CommandPaletteLLM/releases/download/v{version}/CommandPaletteLLM-Setup-{version}-arm64.exe',
	],
});
