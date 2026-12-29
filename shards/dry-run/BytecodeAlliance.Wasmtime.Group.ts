function wasmtime(extension: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'bytecodealliance',
			repo: 'wasmtime',
		},
		urls: [
			`https://github.com/bytecodealliance/wasmtime/releases/download/v{version}/wasmtime-v{version}-x86_64-windows.${extension}`,
		],
	});
}

export default {
	'BytecodeAlliance.Wasmtime': wasmtime('msi'),
	'BytecodeAlliance.Wasmtime.Portable': wasmtime('zip'),
};
