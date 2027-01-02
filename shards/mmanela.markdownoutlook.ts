export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'mmanela',
		repo: 'MarkdownOutlook',
		method: 'api-latest',
		assetRegex: /^MarkdownOutlookSetup\.msi$/i,
	},
});
