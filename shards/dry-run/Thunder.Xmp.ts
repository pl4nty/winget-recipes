export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://static-xl.a.88cdn.com/json/xunlei_video_version_pc.json',
		regex: /XMPSetup(\d+(?:\.\d+)+)xmpgw\.exe/i,
	},
	urls: ['https://xmp.down.sandai.net/xmp/XMPSetup{version}xmpgw.exe'],
});
