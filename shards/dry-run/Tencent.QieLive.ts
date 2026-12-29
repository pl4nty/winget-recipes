export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://live.qq.com/api/client_app/get_download_address?platform=1',
		path: 'data.pc_obs.version_name',
	},
	urls: ['https://upstatic.qiecdn.com/upload/client/QieLiveInstaller_{version}.exe'],
});
