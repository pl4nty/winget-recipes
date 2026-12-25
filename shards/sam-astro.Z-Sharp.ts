export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'sam-astro',
		repo: 'Z-Sharp',
	},
	urls: [
		{
			url: 'https://github.com/sam-astro/Z-Sharp/releases/download/{github.rawTag}/ZSharp-Win-Installer.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['ZSharp-Win-Installer/ZSharp-Setup.exe'],
		},
	],
});
