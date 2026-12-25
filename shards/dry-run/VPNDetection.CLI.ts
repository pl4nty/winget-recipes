export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vpndetection-io',
		repo: 'cli',
	},
	urls: [
		'https://github.com/vpndetection-io/cli/releases/download/v{version}/vpndetection_{version}_windows_386.zip',
		'https://github.com/vpndetection-io/cli/releases/download/v{version}/vpndetection_{version}_windows_amd64.zip',
		'https://github.com/vpndetection-io/cli/releases/download/v{version}/vpndetection_{version}_windows_arm64.zip',
	],
});
