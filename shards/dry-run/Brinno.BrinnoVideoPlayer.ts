export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://brinno.com/pages/support-support-center',
		regex:
			/href=["'](?<url>https:\/\/cdn\.shopify\.com\/s\/files\/[\d/]+\/files\/Setup_Brinno_Video_Player_(?<version>\d+(?:_\d+)+)\.zip)/i,
	},
	version: {
		source: 'file',
	},
	urls: [
		{
			url: '{captures.url}',
			nestedInstallerMatches: ['Setup Brinno Video Player.exe'],
		},
	],
});
