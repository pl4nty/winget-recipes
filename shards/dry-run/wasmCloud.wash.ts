export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wasmCloud',
		repo: 'wasmCloud',
	},
	urls: [
		'https://github.com/wasmCloud/wasmCloud/releases/download/v{version}/wash-x86_64-pc-windows-msvc.zip',
	],
});
