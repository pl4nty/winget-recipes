export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zdaemon.org/?CMD=downloads',
		regex: /ZDaemon (\d+\.\d+\.\d+) for Windows setup/i,
	},
	urls: ['https://downloads.zdaemon.org/zdaemon{version|.|}-setup.exe'],
});
