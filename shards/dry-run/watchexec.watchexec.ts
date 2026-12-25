export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'watchexec',
		repo: 'watchexec',
	},
	urls: [
		'https://github.com/watchexec/watchexec/releases/download/v{version}/watchexec-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/watchexec/watchexec/releases/download/v{version}/watchexec-{version}-aarch64-pc-windows-msvc.zip',
	],
});
