export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nova-ime',
		repo: 'nova-windows',
	},
	urls: [
		'https://github.com/nova-ime/nova-windows/releases/download/v{version}/Nova-{version}-installer.exe',
	],
});
