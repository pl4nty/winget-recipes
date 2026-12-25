export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ghdl',
		repo: 'ghdl',
	},
	urls: [
		{
			url: 'https://github.com/ghdl/ghdl/releases/download/v{version}/ghdl-mcode-{version}-ucrt64.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
