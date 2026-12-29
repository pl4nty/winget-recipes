export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://factory.ai/',
		regex:
			/\.\d+,\d+\.\d+ZM\d+\.\d+,\d+\.\d+c\d+\.\d+\.\d+,\d+\.\d+-\.\d+,\d+\.\d+-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.factory.ai/factory-desktop/releases/{version}.0/win32/x64/Factory-{version}.0%20Setup.exe',
	],
});
