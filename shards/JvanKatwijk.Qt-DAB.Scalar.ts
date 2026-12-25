export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JvanKatwijk',
		repo: 'qt-dab',
		method: 'api-sort',
		assetRegex: /^(?:setup\-qt\-dab\d+\-\d+\.\d+\-scalar\.exe)$/i,
	},
});
