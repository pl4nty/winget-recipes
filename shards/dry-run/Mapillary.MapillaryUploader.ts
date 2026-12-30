export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://tools.mapillary.com/uploader/download/win'],
		regex: /mapillary-uploader-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://tools.mapillary.com/uploader/mapillary-uploader-{version}.exe'],
});
