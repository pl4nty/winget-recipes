export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'klaudiosinani',
		repo: 'ao',
	},
	urls: [
		'https://github.com/klaudiosinani/ao/releases/download/{github.rawTag}/ao-setup-{version}.exe',
	],
});
