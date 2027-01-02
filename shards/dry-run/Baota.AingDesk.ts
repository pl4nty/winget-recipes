export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.aingdesk.com/download/',
		regex: /AingDesk-win-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		'https://cnb.cool/aingdesk/AingDesk/-/releases/download/v{version}/AingDesk-win-{version}-x64.exe',
	],
});
