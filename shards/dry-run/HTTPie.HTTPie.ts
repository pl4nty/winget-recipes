export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'httpie',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/httpie/desktop/releases/download/v{version}/HTTPie-Setup-{version}.exe',
	],
});
