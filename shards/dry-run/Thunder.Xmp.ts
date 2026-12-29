export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://static-xl.a.88cdn.com/json/xunlei_video_version_pc.json',
		path: 'version',
	},
	urls: ['https://xmp.down.sandai.net/xmp/XMPSetup{version}xmpgw.exe'],
});
