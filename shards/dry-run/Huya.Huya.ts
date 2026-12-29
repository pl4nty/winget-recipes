export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.huya.com/huyapc/install/HuyaClientInstall.exe'],
});
