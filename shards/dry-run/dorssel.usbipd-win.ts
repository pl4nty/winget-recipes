export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dorssel',
		repo: 'usbipd-win',
	},
	urls: [
		'https://github.com/dorssel/usbipd-win/releases/download/v{version}/usbipd-win_{version}_x64.msi',
		'https://github.com/dorssel/usbipd-win/releases/download/v{version}/usbipd-win_{version}_arm64.msi',
	],
});
