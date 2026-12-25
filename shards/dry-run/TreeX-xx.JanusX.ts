export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TreeX-xx',
		repo: 'JanusX',
	},
	urls: [
		'https://github.com/TreeX-xx/JanusX/releases/download/v{version}/JanusX-{version}-x64-setup.exe',
	],
});
