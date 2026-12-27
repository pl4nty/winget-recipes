export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kimlimjustin',
		repo: 'xplorer',
		method: 'api-sort',
		kind: 'all',
	},
	urls: [
		'https://github.com/kimlimjustin/xplorer/releases/download/{github.rawTag}/Xplorer_{version}_x64.msi',
	],
});
