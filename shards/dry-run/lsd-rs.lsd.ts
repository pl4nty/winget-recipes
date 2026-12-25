export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lsd-rs',
		repo: 'lsd',
	},
	urls: [
		'https://github.com/lsd-rs/lsd/releases/download/v{version}/lsd-v{version}-i686-pc-windows-msvc.zip',
		'https://github.com/lsd-rs/lsd/releases/download/v{version}/lsd-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
