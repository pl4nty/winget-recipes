export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tekinsv',
		repo: 'tekinote',
	},
	urls: [
		'https://github.com/Tekinsv/tekinote/releases/download/v{version}/Tekinote-Setup-{version}.exe',
	],
});
