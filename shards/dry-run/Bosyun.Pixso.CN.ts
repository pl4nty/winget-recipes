export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://api.pixso.cn/api/upgrade/desktop/bosyun/latest.yml',
	},
});
