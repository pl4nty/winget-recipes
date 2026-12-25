export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chensunlai',
		repo: 'codex-remote',
	},
	urls: [
		'https://github.com/chensunlai/codex-remote/releases/download/v{version}/codex-remote-windows-x64-setup.exe',
	],
});
