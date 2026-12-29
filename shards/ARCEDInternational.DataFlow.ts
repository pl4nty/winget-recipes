export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ARCED-International',
		repo: 'dataflow-releases',
	},
	urls: [
		'https://github.com/ARCED-International/dataflow-releases/releases/download/v{version}/DataFlow_{version}_x64-setup.exe',
	],
});
