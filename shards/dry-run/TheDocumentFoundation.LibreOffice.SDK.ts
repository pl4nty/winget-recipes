export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.documentfoundation.org/libreoffice/stable/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	version: { source: 'display' },
	urls: [
		'https://download.documentfoundation.org/libreoffice/stable/{version}/win/x86/LibreOffice_{version}_Win_x86_sdk.msi',
		'https://download.documentfoundation.org/libreoffice/stable/{version}/win/x86_64/LibreOffice_{version}_Win_x86-64_sdk.msi',
		'https://download.documentfoundation.org/libreoffice/stable/{version}/win/aarch64/LibreOffice_{version}_Win_aarch64_sdk.msi',
	],
});
