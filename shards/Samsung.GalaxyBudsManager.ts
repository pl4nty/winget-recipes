export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.samsung.com/uk/support/model/SM-R175NZKAEUA/',
		regex:
			/"fileName":"GalaxyBudsManager_[^"]+\.exe"[^}]*?"fileVersion":"(?<version>[^"]+)"[^}]*?"filePath":"(?<path>[^"]+\.exe)"/i,
	},
	urls: [
		{
			url: 'https://downloadcenter.samsung.com/content/{captures.path}',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
