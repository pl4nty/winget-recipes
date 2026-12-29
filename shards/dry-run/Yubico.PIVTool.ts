export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://developers.yubico.com/yubico-piv-tool/Release_Notes.html',
		regex: /Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://developers.yubico.com/yubico-piv-tool/Releases/yubico-piv-tool-{version}-win32.msi',
		'https://developers.yubico.com/yubico-piv-tool/Releases/yubico-piv-tool-{version}-win64.msi',
	],
});
