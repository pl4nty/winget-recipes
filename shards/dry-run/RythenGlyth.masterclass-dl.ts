export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RythenGlyth',
		repo: 'masterclass-dl',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex:
			/^(?:masterclass-dl-windows-arm64\.zip|masterclass-dl-windows-arm\.zip|masterclass-dl-windows-amd64\.zip|masterclass-dl-windows-386\.zip)$/i,
	},
});
