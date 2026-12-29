export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.10jqka.com.cn/index/download/id/580/'],
		regex: /Newhsetup_gw(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://sp.thsi.cn/staticS3/mobileweb-upload-static-server.file/app_6/downloadcenter/Newhsetup_gw{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
