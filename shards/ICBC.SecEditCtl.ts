export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://epass.icbc.com.cn/SecEditCtlHostAdv.ICBC.Setup.All.exe'],
});
