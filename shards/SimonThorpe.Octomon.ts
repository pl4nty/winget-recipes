export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'securitypedant',
		repo: 'octomon',
	},
	urls: [
		{
			url: 'https://github.com/securitypedant/octomon/releases/download/v{version}/octomon-x86_64-pc-windows-msvc.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/securitypedant/octomon/releases/download/v{version}/octomon-aarch64-pc-windows-msvc.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
