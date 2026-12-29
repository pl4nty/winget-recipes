export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.documentfoundation.org/libreoffice/stable/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	version: { source: 'display' },
	urls: [
		'https://download.documentfoundation.org/libreoffice/stable/26.8.4/win/x86/LibreOffice_26.8.4_Win_x86.msi',
		'https://download.documentfoundation.org/libreoffice/stable/26.8.4/win/x86_64/LibreOffice_26.8.4_Win_x86-64.msi',
		'https://download.documentfoundation.org/libreoffice/stable/26.8.4/win/aarch64/LibreOffice_26.8.4_Win_aarch64.msi',
	],
});
