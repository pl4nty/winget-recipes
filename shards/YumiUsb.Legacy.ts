export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://yumiusb.com/yumi-legacy/',
		regex: /\/downloads\/YUMI\/YUMI-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://yumiusb.com/?pdl_download=YUMI/YUMI-{version}.exe'],
});
