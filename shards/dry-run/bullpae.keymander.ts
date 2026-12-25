export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bullpae',
		repo: 'keymander',
	},
	urls: [
		'https://github.com/bullpae/keymander/releases/download/v{version}/keymander-winget-x86_64-pc-windows-msvc.zip',
		'https://github.com/bullpae/keymander/releases/download/v{version}/keymander-winget-aarch64-pc-windows-msvc.zip',
	],
});
