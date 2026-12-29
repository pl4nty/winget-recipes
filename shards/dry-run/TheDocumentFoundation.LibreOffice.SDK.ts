export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.libreoffice.org/download-other/',
		regex: /libreoffice-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloadarchive.documentfoundation.org/libreoffice/old/{version}/win/x86/LibreOffice_{version}_Win_x86_sdk.msi',
		'https://downloadarchive.documentfoundation.org/libreoffice/old/{version}/win/x86_64/LibreOffice_{version}_Win_x86-64_sdk.msi',
		'https://downloadarchive.documentfoundation.org/libreoffice/old/{version}/win/aarch64/LibreOffice_{version}_Win_aarch64_sdk.msi',
	],
});
