export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mycloudgame.com/download',
		regex: /download\.mycloudgame\.com\/YiLink-(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://download.mycloudgame.com/YiLink-{version}-Setup.exe'],
});
