export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crash2bash',
		repo: 'bitspring',
		method: 'api-latest',
	},
	urls: [
		{
			url: 'https://github.com/crash2bash/bitspring/releases/download/v{version}/BitSpring-windows-setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
