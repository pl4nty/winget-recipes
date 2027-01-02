export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hashphotos.app/transfer/',
		regex: /app\.hashphotos\.files\.public\/HashPhotosTransfer_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://s3.amazonaws.com/app.hashphotos.files.public/HashPhotosTransfer_{version}.exe'],
});
