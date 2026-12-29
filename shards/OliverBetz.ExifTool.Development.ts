export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://oliverbetz.de/pages/Artikel/ExifTool-for-Windows',
		regex: /ExifTool-for-Windows\/ExifTool_install_(\d+(?:\.\d+)+)_32\.exe/i,
	},
	urls: [
		'https://oliverbetz.de/cms/files/Artikel/ExifTool-for-Windows/ExifTool_install_{version}_32.exe',
		'https://oliverbetz.de/cms/files/Artikel/ExifTool-for-Windows/ExifTool_install_{version}_64.exe',
	],
});
