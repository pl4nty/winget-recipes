export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'klaudiosinani',
		repo: 'tusk',
	},
	urls: [
		'https://github.com/klaudiosinani/tusk/releases/download/{github.rawTag}/tusk-setup-{version}.exe',
	],
});
