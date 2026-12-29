export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deut-lab',
		repo: 'Handy',
		tagRegex: /^v?oice-v/,
		method: 'api-sort',
		assetRegex: /x64-setup\.exe$/i,
	},
});
