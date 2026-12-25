export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fujiapple852',
		repo: 'claptrap',
	},
	urls: [
		{
			url: 'https://github.com/fujiapple852/claptrap/releases/download/{github.rawTag}/claptrap-{version}-x86_64-pc-windows-msvc.zip',
			nestedInstallerMatches: ['claptrap.exe'],
		},
	],
});
