export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CrowdStrike',
		repo: 'perseus',
	},
	urls: [
		'https://github.com/CrowdStrike/perseus/releases/download/v{version}/perseus_windows_386.zip',
		'https://github.com/CrowdStrike/perseus/releases/download/v{version}/perseus_windows_amd64.zip',
		'https://github.com/CrowdStrike/perseus/releases/download/v{version}/perseus_windows_armv7.zip',
		'https://github.com/CrowdStrike/perseus/releases/download/v{version}/perseus_windows_arm64.zip',
	],
});
