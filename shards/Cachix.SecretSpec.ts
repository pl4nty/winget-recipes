export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cachix',
		repo: 'secretspec',
	},
	urls: [
		{
			url: 'https://github.com/cachix/secretspec/releases/download/{github.rawTag}/secretspec-x86_64-pc-windows-msvc.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: [
				'secretspec.exe',
				'git-credential-secretspec.exe',
				'docker-credential-secretspec.exe',
			],
		},
		{
			url: 'https://github.com/cachix/secretspec/releases/download/{github.rawTag}/secretspec-aarch64-pc-windows-msvc.zip',
			overrides: {
				Architecture: 'arm64',
			},
			nestedInstallerMatches: [
				'secretspec.exe',
				'git-credential-secretspec.exe',
				'docker-credential-secretspec.exe',
			],
		},
	],
});
