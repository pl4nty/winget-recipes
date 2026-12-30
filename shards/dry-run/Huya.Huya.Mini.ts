export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.huya.com/huyapc/install/HuyaMiniClient.exe'],
});
