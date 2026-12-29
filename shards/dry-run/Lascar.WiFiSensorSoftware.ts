export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://s3.amazonaws.com/easylogcloud/WiFi%20Sensor%20Software.exe'],
});
