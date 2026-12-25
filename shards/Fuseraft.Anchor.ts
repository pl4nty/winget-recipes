export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fuseraft',
		repo: 'anchor',
	},
	urls: [
		'https://github.com/fuseraft/anchor/releases/download/{github.rawTag}/anchor-{version}-win-x64.zip',
	],
});
