export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marcinjahn',
		repo: 'puff',
	},
	urls: [
		'https://github.com/marcinjahn/puff/releases/download/v{version}/puff-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/marcinjahn/puff/releases/download/v{version}/puff-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
