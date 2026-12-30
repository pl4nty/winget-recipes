export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ImaKento',
		repo: 'Sondev-Terminal',
	},
	urls: [
		'https://github.com/ImaKento/Sondev-Terminal/releases/download/v{version}/SondevTerminal-setup-{version}.exe',
	],
});
