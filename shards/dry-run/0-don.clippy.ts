export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0-don',
		repo: 'clippy',
	},
	urls: [
		'https://github.com/0-don/clippy/releases/download/v{version}/clippy_{version}_x64-setup.exe',
		'https://github.com/0-don/clippy/releases/download/v{version}/clippy_{version}_arm64-setup.exe',
	],
});
