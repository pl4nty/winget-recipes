export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leazoot',
		repo: 'clift',
	},
	urls: [
		'https://github.com/leazoot/clift/releases/download/v{version}/clift-{version}-x86_64-pc-windows-msvc.zip',
	],
});
