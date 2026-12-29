export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'enesoglu',
		repo: 'android-usb-reverse-tethering',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/enesoglu/android-usb-reverse-tethering/releases/download/v{version}/USB-Relay-{version}-windows-x64-setup.exe',
	],
});
