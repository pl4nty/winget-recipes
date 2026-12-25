export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tanakamasayuki',
		repo: 'wsl-usb-identity-manager',
	},
	urls: [
		'https://github.com/tanakamasayuki/wsl-usb-identity-manager/releases/download/v{version}/wsl-usb-identity-manager_{version}_x64_setup.exe',
	],
});
