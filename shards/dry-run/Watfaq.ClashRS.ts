export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oxi-proxy',
		repo: 'clash-rs',
	},
	urls: [
		'https://github.com/oxi-proxy/clash-rs/releases/download/v{version}/clash-rs-i686-pc-windows-msvc.exe',
		'https://github.com/oxi-proxy/clash-rs/releases/download/v{version}/clash-rs-x86_64-pc-windows-msvc.exe',
		'https://github.com/oxi-proxy/clash-rs/releases/download/v{version}/clash-rs-aarch64-pc-windows-msvc.exe',
	],
});
