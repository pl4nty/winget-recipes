export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'P1NK0',
		repo: 'mr-rogers',
		method: 'api-latest',
		assetRegex: /^mr-rogers_[\d.]+_windows_amd64\.exe$/,
	},
});
