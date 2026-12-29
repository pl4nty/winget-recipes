export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://tron.jiyunhudong.com/api/sdk/check_update?pid=6888137292980951303&uid=&branch=master&buildId=',
		path: 'data.manifest.win32.version',
	},
	urls: ['https://lf6-cdn-tos.douyinstatic.com/obj/venus/StreamingTool-{version}-x64.exe'],
});
