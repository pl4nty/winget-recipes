export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mwo-dk',
		repo: 'coxswain',
	},
	urls: [
		{
			url: 'https://github.com/mwo-dk/coxswain/releases/download/v{version}/coxswain-terminal-v{version}-x86_64-pc-windows-msvc.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/mwo-dk/coxswain/releases/download/v{version}/coxswain-terminal-v{version}-aarch64-pc-windows-msvc.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
