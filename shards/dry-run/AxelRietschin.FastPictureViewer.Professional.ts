export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://cdn.fastpictureviewer.com/bin/FastPictureViewer64.msi',
		'https://cdn.fastpictureviewer.com/bin/FastPictureViewer.msi',
	],
});
