export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fathah',
		repo: 'hermes-desktop',
	},
	urls: [
		'https://github.com/fathah/hermes-desktop/releases/download/v{version}/hermes-desktop-{version}-setup.exe',
	],
});
