export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'tgrep',
	},
	urls: [
		'https://github.com/microsoft/tgrep/releases/download/v{version}/tgrep-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/microsoft/tgrep/releases/download/v{version}/tgrep-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
