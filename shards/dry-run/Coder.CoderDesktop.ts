export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coder',
		repo: 'coder-desktop-windows',
	},
	urls: [
		'https://github.com/coder/coder-desktop-windows/releases/download/v{version}/CoderDesktop-{version}-x64.exe',
		'https://github.com/coder/coder-desktop-windows/releases/download/v{version}/CoderDesktop-{version}-arm64.exe',
	],
});
