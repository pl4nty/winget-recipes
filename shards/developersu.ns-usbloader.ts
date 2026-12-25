export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'developersu',
		repo: 'ns-usbloader',
	},
	urls: [
		'https://github.com/developersu/ns-usbloader/releases/download/{github.rawTag}/Installer-{version}.exe',
	],
});
