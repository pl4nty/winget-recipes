export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'legeling',
		repo: 'PromptHub',
	},
	urls: [
		'https://github.com/legeling/PromptHub/releases/download/v{version}/PromptHub-Setup-{version}-x64.exe',
		'https://github.com/legeling/PromptHub/releases/download/v{version}/PromptHub-Setup-{version}-arm64.exe',
	],
});
