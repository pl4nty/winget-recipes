export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wasmerio',
		repo: 'wasmer',
	},
	urls: [
		{
			url: 'https://github.com/wasmerio/wasmer/releases/download/v{version}/wasmer-windows.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
