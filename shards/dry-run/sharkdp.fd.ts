export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sharkdp',
		repo: 'fd',
	},
	urls: [
		'https://github.com/sharkdp/fd/releases/download/v{version}/fd-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/sharkdp/fd/releases/download/v{version}/fd-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/sharkdp/fd/releases/download/v{version}/fd-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
