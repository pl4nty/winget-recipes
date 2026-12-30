export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'joaopmatos',
		repo: 'tinyAmbient',
	},
	urls: [
		'https://github.com/joaopmatos/tinyAmbient/releases/download/v{version}/tinyambient-{version}-windows-x86_64.zip',
	],
});
