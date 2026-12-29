export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://venus.douyucdn.cn/venus/release/pc/checkPackage?appCode=Douyu_Live_PC_Client',
		path: 'data.versionName',
	},
	urls: ['data.fileUrl'],
});
