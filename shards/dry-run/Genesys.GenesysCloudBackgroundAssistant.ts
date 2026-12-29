export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://apps.mypurecloud.com/background-assistant-windows/appcast.xml',
		regex: /url="(?<link>https:[^"]*?-windows-(?<version>\d+(?:\.\d+)+)-x86\.exe)"/i,
	},
	urls: ['{captures.link}'],
});
