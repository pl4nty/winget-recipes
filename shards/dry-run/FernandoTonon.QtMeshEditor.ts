export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fernandotonon',
		repo: 'QtMeshEditor',
		method: 'api-sort',
		perPage: 100,
	},
	urls: [
		'https://github.com/fernandotonon/QtMeshEditor/releases/download/{version}/QtMeshEditor-{version}-bin-Windows.zip',
	],
});
