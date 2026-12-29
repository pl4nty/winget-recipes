export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'm1nuzz',
		repo: 'flux-launcher',
	},
	urls: [
		'https://github.com/m1nuzz/flux-launcher/releases/download/v{version}/FluxLauncher-Setup.exe',
	],
});
