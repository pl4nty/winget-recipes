export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.gadwin.com/download/version_info.xml',
		regex: /ScreenRecorder(\d+)_Win32\.msi/i,
	},
	urls: [
		'https://www.gadwin.com/download/ScreenRecorder{version}_Win32.msi',
		'https://www.gadwin.com/download/ScreenRecorder{version}_Win64.msi',
	],
});
