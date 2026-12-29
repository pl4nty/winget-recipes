export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jeroenflvr',
		repo: 'datapress',
		method: 'api-sort',
		assetRegex: /^datapress-.*x86_64-pc-windows-msvc\.zip$/i,
	},
});
