export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ibigbug',
		repo: 'clash-rs',
	},
	urls: [
		'https://github.com/ibigbug/clash-rs/releases/download/v{version}/clash-rs-i686-pc-windows-msvc.exe',
		'https://github.com/ibigbug/clash-rs/releases/download/v{version}/clash-rs-x86_64-pc-windows-msvc.exe',
		'https://github.com/ibigbug/clash-rs/releases/download/v{version}/clash-rs-aarch64-pc-windows-msvc.exe',
	],
});
