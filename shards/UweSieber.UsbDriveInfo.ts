export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.uwe-sieber.de/usbdriveinfo_e.html',
		regex: /USB Drive Info V(\d+\.\d+\.\d+)/i,
	},
	urls: [
		'https://www.uwe-sieber.de/files/UsbDriveInfo{version|.|}_Win32.zip',
		'https://www.uwe-sieber.de/files/UsbDriveInfo{version|.|}_x64.zip',
	],
});
