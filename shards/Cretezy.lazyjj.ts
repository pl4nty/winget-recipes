export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cretezy',
		repo: 'lazyjj',
		method: 'api-sort',
		assetRegex: /-x86_64-pc-windows-msvc\.zip$/i,
	},
});
