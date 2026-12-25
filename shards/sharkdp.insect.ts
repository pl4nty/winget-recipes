export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sharkdp',
		repo: 'insect',
		assetRegex: /^(?:insect-windows-x64\.exe|insect-windows-x86\.exe)$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
