export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arvindell',
		repo: 'sessiongraph',
	},
	urls: [
		'https://github.com/arvindell/sessiongraph/releases/download/v{version}/sessiongraph-win32-x64.msi',
	],
});
