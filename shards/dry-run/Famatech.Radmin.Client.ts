export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.radmin.com/download/',
		regex: /Radmin_Viewer_(\d+(?:\.\d+)+)_Port\.zip/i,
	},
	urls: [
		'https://download.radmin.com/download/files/Radmin_Viewer_{version}_ML.msi',
		'https://download.radmin.com/download/files/Radmin_Viewer_{version}_Port.zip',
	],
});
