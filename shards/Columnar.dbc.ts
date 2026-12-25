export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'columnar-tech',
		repo: 'dbc',
	},
	urls: [
		'https://github.com/columnar-tech/dbc/releases/download/{github.rawTag}/dbc-windows-amd64-{version}.zip',
		'https://github.com/columnar-tech/dbc/releases/download/{github.rawTag}/dbc-{version}-x64.msi',
	],
});
