export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://purple-api.plaync.com/api/categories/purpleWeb/contents/purple-store?keySets=purple-download-info',
		regex:
			/"windowsLink":"(?<url>https:\/\/[^"]+\/PURPLE_Installer_(?<version>\d+(?:_\d+)+)\.exe)"/i,
	},
	version: '{version|_|.}',
	urls: [
		{
			url: '{captures.url}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
