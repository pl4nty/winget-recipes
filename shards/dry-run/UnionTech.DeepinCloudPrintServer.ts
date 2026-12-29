export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdimage.deepin.com/applications/deepin-cloud-print/',
		regex: /DeepinCloudPrintServerInstaller_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://cdimage.deepin.com/applications/deepin-cloud-print/DeepinCloudPrintServerInstaller_{version}.exe',
		'https://cdimage.deepin.com/applications/deepin-cloud-print/DeepinCloudPrintServerInstaller_{version}.exe?l=zh-CN',
	],
});
