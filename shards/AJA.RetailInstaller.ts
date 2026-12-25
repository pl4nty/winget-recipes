export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.aja.com/products/aja-control-room',
		regex:
			/https:\/\/www\.aja\.com\/support\/item\-download\/10199\/AJA\-Software\-Installer_Windows_v(\d+(?:\.\d+)+)_Release\.zip/i,
	},
	version: '{version}.0',
	urls: [
		'https://www.aja.com/support/item-download/10199/AJA-Software-Installer_Windows_v{version}_Release.zip',
	],
});
