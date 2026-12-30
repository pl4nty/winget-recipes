export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://file2.speedtest.cn/pc/win64/version.json',
		path: 'version',
	},
	urls: ['https://file2.speedtest.cn/pc/win64/测速网%20Setup%20{version}.exe'],
});
