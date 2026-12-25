export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.britymeeting.com/statics/client/windows/meeting/BrityMeeting_Install_net4.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.britymeeting.com/statics/client/windows/meeting/BrityMeeting_Install_net4.exe',
		header: 'last-modified',
	},
	replace: true,
});
