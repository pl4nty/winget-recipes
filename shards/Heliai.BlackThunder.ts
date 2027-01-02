export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://baishan.cdn.heilei.com/Version/HLInstall2203.exe'],
	state: { source: 'value', value: '{version}' },
});
