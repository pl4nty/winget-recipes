export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nvm-windows',
		repo: 'nvm',
	},
	urls: [
		'https://github.com/nvm-windows/nvm/releases/download/v{version}/nvm-{version}-x64-setup.exe',
		'https://github.com/nvm-windows/nvm/releases/download/v{version}/nvm-{version}-arm64-setup.exe',
	],
});
