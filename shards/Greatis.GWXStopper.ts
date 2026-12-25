export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://greatis.com/blog/what-is-gwx-gwx-exe',
		regex: /GWX Stopper version: (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.greatis.com/stop-gwx-from-startup.zip',
			nestedInstallerMatches: ['GWXStopper_setup.exe'],
		},
	],
	replace: true,
});
