export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://pc-store.lenovomm.cn/upgrade/indep/upgrade_check',
		path: 'data.versionName',
	},
	urls: ['data.downloadUrl'],
});
