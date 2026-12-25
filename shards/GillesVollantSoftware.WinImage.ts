export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.winimage.com/download.htm',
		regex: /download\/wima64(?<version>(?<major>\d+)(?<minor>\d))\.zip/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: [
		{
			url: 'https://www.winimage.com/download/winima{captures.version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.winimage.com/download/wima64{captures.version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.winimage.com/download/wima64{captures.version}_arm64.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.winimage.com/winimage.htm',
	},
});
