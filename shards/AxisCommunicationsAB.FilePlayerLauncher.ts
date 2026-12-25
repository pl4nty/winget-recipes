export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ftp.axis.com/pub/axis/software/cam_srv/file_player/latest/AxisFilePlayer.exe'],
	state: {
		source: 'response-header',
		url: 'https://ftp.axis.com/pub/axis/software/cam_srv/file_player/latest/AxisFilePlayer.exe',
		header: 'etag',
	},
	replace: true,
});
