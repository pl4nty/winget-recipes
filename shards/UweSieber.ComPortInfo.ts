export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.uwe-sieber.de/ComPortInfo_e.html',
		regex: /COM Port Info V(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.uwe-sieber.de/files/ComPortInfo_Win32.zip',
		'https://www.uwe-sieber.de/files/ComPortInfo_x64.zip',
	],
});
