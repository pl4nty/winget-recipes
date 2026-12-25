export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '2ship2harkinian',
		repo: '2ship2harkinian',
		method: 'api-sort',
		assetRegex: /^(?:\d+Ship\-Keiichi\-Charlie\-Win64\.zip)$/i,
	},
});
