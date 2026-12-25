export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anttiak',
		repo: 'lofeline-windows',
	},
	urls: [
		'https://github.com/anttiak/lofeline-windows/releases/download/{github.rawTag}/LoFeline-{version}-setup.exe',
	],
});
