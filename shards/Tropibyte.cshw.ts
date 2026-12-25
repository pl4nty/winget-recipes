export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tropibyte',
		repo: 'cshw-releases',
	},
	urls: [
		'https://github.com/tropibyte/cshw-releases/releases/download/{github.rawTag}/cshw-setup-{version}.exe',
	],
});
