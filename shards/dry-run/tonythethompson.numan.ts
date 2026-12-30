export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'numan-cli',
		repo: 'numan',
	},
	urls: [
		'https://github.com/numan-cli/numan/releases/download/v{version}/numan-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/numan-cli/numan/releases/download/v{version}/numan-{version}-aarch64-pc-windows-msvc.zip',
	],
});
