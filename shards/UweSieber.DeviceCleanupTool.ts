export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.uwe-sieber.de/misc_tools.html#devicecleanup',
		regex: /\s*Tool\s*V(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.uwe-sieber.de/files/DeviceCleanup_Win32.zip',
		'https://www.uwe-sieber.de/files/DeviceCleanup_x64.zip',
	],
	replace: true,
});
