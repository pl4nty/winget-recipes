export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zer0ken',
		repo: 'xmux',
	},
	urls: [
		'https://github.com/zer0ken/xmux/releases/download/v{version}/xmux-v{version}-x86_64-pc-windows-msvc.exe',
	],
});
