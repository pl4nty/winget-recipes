export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eaglespirittech',
		repo: 'perch',
	},
	urls: [
		'https://github.com/eaglespirittech/perch/releases/download/{github.rawTag}/Perch-{version}-setup.exe',
	],
});
