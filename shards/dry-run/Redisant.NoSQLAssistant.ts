export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'nosql-assistant-release',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^NoSqlAssistant-[\w.+-]+-windows\.zip$/i,
	},
});
