export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Electron-x',
		repo: 'GbxDump',
	},
	urls: [
		{
			url: 'https://github.com/Electron-x/GbxDump/releases/download/v{version}/gbxdump.zip',
			nestedInstallerMatches: ['Setup/x64/GbxDump64.msi'],
		},
		{
			url: 'https://github.com/Electron-x/GbxDump/releases/download/v{version}/gbxdump.zip',
			nestedInstallerMatches: ['Setup/x86/GbxDump.msi'],
		},
	],
});
