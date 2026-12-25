export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'typstyle-rs',
		repo: 'typstyle',
	},
	urls: [
		'https://github.com/typstyle-rs/typstyle/releases/download/v{version}/typstyle-x86_64-pc-windows-msvc.exe',
		'https://github.com/typstyle-rs/typstyle/releases/download/v{version}/typstyle-aarch64-pc-windows-msvc.exe',
	],
});
