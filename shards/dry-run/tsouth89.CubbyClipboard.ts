export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'btsouth',
		repo: 'cubby-clipboard',
	},
	urls: [
		'https://github.com/btsouth/cubby-clipboard/releases/download/v{version}/Cubby.Clipboard_{version}_x64-setup.exe',
		'https://github.com/btsouth/cubby-clipboard/releases/download/v{version}/Cubby.Clipboard_{version}_arm64-setup.exe',
	],
});
