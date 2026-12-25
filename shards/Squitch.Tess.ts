export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Squitch1',
		repo: 'Tess',
	},
	urls: [
		'https://github.com/Squitch1/Tess/releases/download/{github.rawTag}/tess-{version}-setup-x86_64.exe',
	],
});
