export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devicedaw',
		repo: 'device',
	},
	urls: [
		'https://github.com/devicedaw/device/releases/download/v{version}/Device-{version}-windows-x64-setup.exe',
	],
});
