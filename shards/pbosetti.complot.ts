export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pbosetti',
		repo: 'complot',
	},
	urls: [
		'https://github.com/pbosetti/complot/releases/download/v{version}/complot-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
