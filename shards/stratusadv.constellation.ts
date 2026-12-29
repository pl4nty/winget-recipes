export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stratusadv',
		repo: 'constellation',
	},
	urls: [
		'https://github.com/stratusadv/constellation/releases/download/v{version}/constellation-setup-{version}.exe',
	],
});
