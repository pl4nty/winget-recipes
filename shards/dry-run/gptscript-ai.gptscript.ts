export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gptscript-ai',
		repo: 'gptscript',
	},
	urls: [
		'https://github.com/gptscript-ai/gptscript/releases/download/{github.rawTag}/gptscript-v{version}-windows-amd64.zip',
	],
	version: 'vv{version}',
});
