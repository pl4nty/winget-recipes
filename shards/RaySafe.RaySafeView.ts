export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.raysafe.com/resource/software/raysafe-view-software-multilingual-recommended',
		regex:
			/\/sites\/default\/files\/(?<file>RaySafe_?View(?:Setup)?_(?<version>\d+\.\d+\.\d+)[\w-]*\.zip)/i,
	},
	urls: [
		{
			url: 'https://www.raysafe.com/sites/default/files/{captures.file}',
			nestedInstallerMatches: ['setup.exe'],
		},
	],
});
