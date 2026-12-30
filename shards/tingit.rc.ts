export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://rc-data.tingit.cn/d/rc-data/%E7%94%B5%E8%84%91%E8%BD%AF%E4%BB%B6/%E7%9B%B2%E7%94%A8%E8%BE%85%E5%8A%A9/%E5%90%ACIT%E8%B5%84%E6%BA%90%E7%A4%BE%E5%8C%BA_1.0.7.0829.exe?sign=73sKnAEsQbnDYQCaS7pOSRRUj51ZE8p3fpb0fj7OU6U=:0',
	],
	state: { source: 'value', value: '{version}' },
});
