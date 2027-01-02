export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.mirillis.com/liveupdate/liveupdate_action.xml',
		regex: />Action!\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.mirillis.com/files/action_{version|.|_}_setup.exe'],
});
