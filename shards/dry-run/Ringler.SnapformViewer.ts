export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://download.snapform.com/redirect/sf_upgrade_1_6.php?os=exe',
		regex: /viewer\/SFViewer_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: [
		'https://mirror1.steuersoftware.ch/snapform/viewer/SFViewer_{version}.exe',
		'https://mirror1.steuersoftware.ch/snapform/viewer/SFViewer_x64_{version}.exe',
	],
});
