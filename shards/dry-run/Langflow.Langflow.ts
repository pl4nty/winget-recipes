export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'langflow-ai',
		repo: 'langflow',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^Langflow_[\w.+-]+_x64_en-US\.msi$/i,
	},
});
