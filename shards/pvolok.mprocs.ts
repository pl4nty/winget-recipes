export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pvolok',
		repo: 'dekit',
	},
	urls: [
		'https://github.com/pvolok/dekit/releases/download/v{version}/dekit-x86_64-pc-windows-msvc.zip',
	],
});
