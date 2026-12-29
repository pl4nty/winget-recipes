export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://developers.yubico.com/yubikey-manager-qt/Releases/',
		regex: /yubikey-manager-qt-(\d+(?:\.\d+)+)-win32\.exe/i,
	},
	urls: [
		'https://developers.yubico.com/yubikey-manager-qt/Releases/yubikey-manager-qt-{version}-win32.exe',
		'https://developers.yubico.com/yubikey-manager-qt/Releases/yubikey-manager-qt-{version}-win64.exe',
	],
});
