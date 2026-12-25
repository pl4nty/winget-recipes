export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axeprpr',
		repo: 'ssh-copy-id-windows',
	},
	urls: [
		'https://github.com/axeprpr/ssh-copy-id-windows/releases/download/{github.rawTag}/ssh-copy-id.exe',
	],
});
