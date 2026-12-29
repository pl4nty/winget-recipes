export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://developers.yubico.com/yubikey-manager/Releases/',
		regex: /yubikey-manager-(\d+(?:\.\d+)+)-win64\.msi/i,
	},
	urls: [
		'https://developers.yubico.com/yubikey-manager/Releases/yubikey-manager-{version}-win64.msi',
	],
});
