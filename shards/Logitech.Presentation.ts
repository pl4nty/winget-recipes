export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.logi.com/api/v2/help_center/en-us/articles.json?label_names=websoftware%3D01M904DJ39JDT3RPZ3GN5SXVS3,webcontent%3Dproductdownload&per_page=100',
		regex: /techsupport\/presentation\/LogiPresentation_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download01.logi.com/web/ftp/pub/techsupport/presentation/LogiPresentation_{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://support.logi.com/hc/en-us/articles/360025141634',
	},
});
