export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://api.pixso.net/api/upgrade/desktop/bosyun/latest.yml',
	},
});
