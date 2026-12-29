export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdimage.deepin.com/applications/deepin-cloud-scan/',
		regex: /DeepinCloudScanServerInstaller_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://cdimage.deepin.com/applications/deepin-cloud-scan/DeepinCloudScanServerInstaller_{version}.exe',
		'https://cdimage.deepin.com/applications/deepin-cloud-scan/DeepinCloudScanServerInstaller_{version}.exe?l=zh-CN',
	],
});
