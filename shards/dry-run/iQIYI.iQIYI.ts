export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.iqiyi.com/appstore.html',
		regex: /-ver">当前版本(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://mesh.if.iqiyi.com/player/upgrade/file/{version}/IQIYIsetup_winget.exe'],
});
