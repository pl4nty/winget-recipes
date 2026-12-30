export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://dldir1.qq.com/invc/qqimage/QQImage_Setup_30_890.exe'],
	state: { source: 'value', value: '{version}' },
});
