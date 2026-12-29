export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yvgude',
		repo: 'lean-ctx',
	},
	urls: [
		'https://github.com/yvgude/lean-ctx/releases/download/v{version}/lean-ctx-x86_64-pc-windows-msvc-cuda.zip',
	],
});
