export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mokeyish',
		repo: 'smartdns-rs',
	},
	urls: [
		'https://github.com/mokeyish/smartdns-rs/releases/download/v{version}/smartdns-i686-pc-windows-msvc-v{version}.zip',
		'https://github.com/mokeyish/smartdns-rs/releases/download/v{version}/smartdns-x86_64-pc-windows-msvc-v{version}.zip',
		'https://github.com/mokeyish/smartdns-rs/releases/download/v{version}/smartdns-aarch64-pc-windows-msvc-v{version}.zip',
	],
});
