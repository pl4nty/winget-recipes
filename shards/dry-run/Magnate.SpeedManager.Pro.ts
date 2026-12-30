export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://file2.speedtest.cn/pc-pro/win64/version.json',
		path: 'version',
	},
	urls: ['https://file2.speedtest.cn/pc-pro/win64/网维助手%20Setup%20{version}.exe'],
});
