export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://developers.yubico.com/yubikey-personalization-gui/Releases/',
		regex: /href="yubikey-personalization-gui-(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		'https://developers.yubico.com/yubikey-personalization-gui/Releases/yubikey-personalization-gui-{version}.exe',
	],
});
