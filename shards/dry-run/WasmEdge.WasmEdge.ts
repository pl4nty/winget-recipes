export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WasmEdge',
		repo: 'WasmEdge',
	},
	urls: [
		'https://github.com/WasmEdge/WasmEdge/releases/download/{version}/WasmEdge-{version}-windows.msi',
	],
});
