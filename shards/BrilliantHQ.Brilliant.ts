export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.brilliant.design/v1/versions/latest?isDownload=true&platform=windows',
		path: 'version',
	},
	urls: ['https://api.brilliant.design/v1/download/windows/{version}'],
});
