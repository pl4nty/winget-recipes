export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'barewalker',
		repo: 'koyubi',
		method: 'api-sort',
		assetRegex: /^(?:koyubi\-\d+\.\d+\.\d+\-setup\.exe)$/i,
	},
});
