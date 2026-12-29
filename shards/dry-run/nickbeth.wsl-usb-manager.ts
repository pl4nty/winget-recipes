export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nickbeth',
		repo: 'wsl-usb-manager',
	},
	urls: [
		'https://github.com/nickbeth/wsl-usb-manager/releases/download/v{version}/wsl-usb-manager.exe',
	],
});
