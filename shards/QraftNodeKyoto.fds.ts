export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tsucky230',
		repo: 'fds',
	},
	urls: [
		'https://github.com/tsucky230/fds/releases/download/v{version}/fds-{version}-x86_64-pc-windows-msvc.exe',
		'https://github.com/tsucky230/fds/releases/download/v{version}/fds-{version}-aarch64-pc-windows-msvc.exe',
	],
});
