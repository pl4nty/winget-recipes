export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nefarius',
		repo: 'ViGEmBus',
	},
	urls: [
		{
			url: 'https://github.com/nefarius/ViGEmBus/releases/download/v{version}/ViGEmBus_{version}_x64_x86_arm64.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/nefarius/ViGEmBus/releases/download/v{version}/ViGEmBus_{version}_x64_x86_arm64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/nefarius/ViGEmBus/releases/download/v{version}/ViGEmBus_{version}_x64_x86_arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
