export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LioQing',
		repo: 'llm-extension-for-cmd-pal',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/LioQing/llm-extension-for-cmd-pal/releases/download/v{version}/LioQing.LLMExtensionforCommandPalette_{version}.0_arm64.msix',
		'https://github.com/LioQing/llm-extension-for-cmd-pal/releases/download/v{version}/LioQing.LLMExtensionforCommandPalette_{version}.0_x64.msix',
	],
});
