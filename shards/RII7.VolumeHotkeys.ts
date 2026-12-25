export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rii7.com/volume-hotkeys/',
		regex: /\/assets\/file\/vh_(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		{
			url: 'https://rii7.com/assets/file/vh_{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['Volume Hotkeys.exe'],
		},
	],
});
