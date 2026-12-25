export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sxyazi',
		repo: 'yazi',
	},
	urls: [
		'https://github.com/sxyazi/yazi/releases/download/v{version}/yazi-x86_64-pc-windows-msvc.zip',
		'https://github.com/sxyazi/yazi/releases/download/v{version}/yazi-aarch64-pc-windows-msvc.zip',
	],
});
