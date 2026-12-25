export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sharkdp',
		repo: 'hyperfine',
	},
	urls: [
		'https://github.com/sharkdp/hyperfine/releases/download/v{version}/hyperfine-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/sharkdp/hyperfine/releases/download/v{version}/hyperfine-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/sharkdp/hyperfine/releases/download/v{version}/hyperfine-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
