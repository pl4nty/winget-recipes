export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://autoglm.aminer.cn/autoclaw/updates/latest.yml',
	},
});
