export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'template-analyzer',
	},
	urls: [
		'https://github.com/Azure/template-analyzer/releases/download/v{version}/TemplateAnalyzer-win-x64.zip',
		'https://github.com/Azure/template-analyzer/releases/download/v{version}/TemplateAnalyzer-win-arm64.zip',
	],
});
