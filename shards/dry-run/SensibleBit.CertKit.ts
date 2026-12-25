export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sensiblebit',
		repo: 'certkit',
	},
	urls: [
		'https://github.com/sensiblebit/certkit/releases/download/v{version}/certkit_{version}_windows_amd64.zip',
		'https://github.com/sensiblebit/certkit/releases/download/v{version}/certkit_{version}_windows_arm64.zip',
	],
});
