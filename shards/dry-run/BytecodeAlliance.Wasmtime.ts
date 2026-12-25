export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bytecodealliance',
		repo: 'wasmtime',
	},
	urls: [
		'https://github.com/bytecodealliance/wasmtime/releases/download/v{version}/wasmtime-v{version}-x86_64-windows.msi',
	],
});
