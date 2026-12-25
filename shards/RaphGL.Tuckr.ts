export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RaphGL',
		repo: 'Tuckr',
		method: 'api-sort',
		assetRegex: /^tuckr-x86_64-windows\.exe$/i,
	},
});
