export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mikemaste1',
		repo: 'Etherprof',
	},
	urls: [
		'https://github.com/mikemaste1/Etherprof/releases/download/{github.rawTag}/Etherprof-Setup-{version}.exe',
	],
});
