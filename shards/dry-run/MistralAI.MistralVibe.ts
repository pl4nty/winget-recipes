export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mistralai',
		repo: 'mistral-vibe',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^vibe-windows-x86_64-[\w.+-]+\.zip$/i,
	},
});
