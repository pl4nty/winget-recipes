export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nanbingxyz',
		repo: '5ire',
	},
	urls: [
		'https://github.com/nanbingxyz/5ire/releases/download/v{version}/5ire-Setup-{version}.exe',
	],
});
