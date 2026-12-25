export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cubism.live2d.com/editor/js/download.js',
		regex: /LATEST_VERSION_WIN = "(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://cubism.live2d.com/editor/bin/Live2D_Cubism_Setup_{version}.exe'],
});
