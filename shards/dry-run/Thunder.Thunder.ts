export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://client-version-quality.xunlei.com/ci/v1/public/versionManage/versions/latest?clientId=XW-G4v1H72tgfJym&showChannelUrl=true',
		path: 'data.versionName',
	},
	urls: ['https://down.sandai.net/thunder_pc/ThunderSetup{version}xl.exe'],
});
