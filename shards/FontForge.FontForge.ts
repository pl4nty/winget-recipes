export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fontforge',
		repo: 'fontforge',
		method: 'api-latest',
		assetRegex: /^FontForge-[\d-]+-Windows-[^/]+\.exe$/i,
	},
});
