export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'desowin',
		repo: 'usbpcap',
	},
	urls: [
		'https://github.com/desowin/usbpcap/releases/download/{github.rawTag}/USBPcapSetup-{version}.exe',
	],
});
