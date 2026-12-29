export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.kdocs.cn/kdg/api/v1/params/MusaConfig',
		path: 'data.download-url.platforms.mac-arm.version',
	},
	urls: ['https://qn.cache.wpscdn.cn/lingxi-ai/win/{version}/lingxi-desktop-{version}-setup.exe'],
});
