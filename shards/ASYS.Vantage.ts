export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asystech-chen',
		repo: 'Vantage',
	},
	urls: [
		{
			url: 'https://dl.asystech.cn/latest/amd/vantage-{version}.x86_64-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://dl.asystech.cn/latest/aarch/vantage-{version}.aarch64-installer.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
