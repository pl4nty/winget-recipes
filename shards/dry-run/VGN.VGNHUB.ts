export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.vgnlab.com.cn/api/vhub/version',
		path: 'data.version',
	},
	urls: ['https://cdn.vgnclub.com/vgn/driver/vhub/{version}/VGN_VHUB_installer.exe'],
});
