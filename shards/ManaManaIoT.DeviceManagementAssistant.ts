export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://iot.maxhub.com/api/cvte-cmdp-server/v1/client/download',
		path: 'data.0.version',
	},
	urls: ['data.0.downloadUrl'],
});
