export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dan-sherwin',
		repo: 'DevLogBus',
	},
	urls: [
		'https://github.com/dan-sherwin/DevLogBus/releases/download/{github.rawTag}/devlogbus_v{version}_windows_amd64.zip',
		'https://github.com/dan-sherwin/DevLogBus/releases/download/{github.rawTag}/devlogbus_v{version}_windows_arm64.zip',
	],
});
