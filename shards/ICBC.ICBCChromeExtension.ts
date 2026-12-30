export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://epass.icbc.com.cn/ICBCChromeExtension.msi'],
});
