export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saucelabs',
		repo: 'forwarder',
	},
	urls: [
		'https://github.com/saucelabs/forwarder/releases/download/v{version}/forwarder-{version}_windows.aarch64.zip',
		'https://github.com/saucelabs/forwarder/releases/download/v{version}/forwarder-{version}_windows.x86_64.zip',
	],
});
