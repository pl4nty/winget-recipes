export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'betaflight',
		repo: 'betaflight-app',
	},
	urls: [
		'https://github.com/betaflight/betaflight-app/releases/download/{version}/betaflight-configurator_{version}_win64-installer.exe',
	],
});
