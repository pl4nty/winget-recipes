export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://static.rust-lang.org/rustup/release-stable.toml',
		regex: /\nversion\s*=\s*'([\d.]+)'/i,
	},
	urls: [
		'https://static.rust-lang.org/rustup/archive/{version}/i686-pc-windows-msvc/rustup-init.exe',
		'https://static.rust-lang.org/rustup/archive/{version}/x86_64-pc-windows-msvc/rustup-init.exe',
		'https://static.rust-lang.org/rustup/archive/{version}/aarch64-pc-windows-msvc/rustup-init.exe',
	],
});
