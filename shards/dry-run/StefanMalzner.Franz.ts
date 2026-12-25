export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meetfranz',
		repo: 'franz',
	},
	urls: [
		'https://github.com/meetfranz/franz/releases/download/v{version}/Franz-Setup-{version}.exe',
	],
});
