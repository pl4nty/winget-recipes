export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.aver.com/AVerTouchWindows/check4Update/update.cfg',
		regex: /\bVersion="(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://download.aver.com/AVerTouchWindows/check4Update/AVerTouch.zip'],
});
