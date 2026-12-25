export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.samsung.com/ie/support/model/LH24KMC3BGCXEN/',
		regex:
			/"fileName":"QRBarcodeScanner_SDK_[^"]+\.zip"[^}]*?"fileVersion":"(?<version>[^"]+)"[^}]*?"filePath":"(?<path>[^"]+\.zip)"/i,
	},
	urls: [
		{
			url: 'https://downloadcenter.samsung.com/content/{captures.path}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
