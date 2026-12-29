export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '2fa0',
		repo: 'xylring',
	},
	urls: [
		'https://github.com/2fa0/xylring/releases/download/v{version}/xylring-setup-{version}-amd64.exe',
	],
});
