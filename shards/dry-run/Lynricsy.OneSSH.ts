export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lynricsy',
		repo: 'OneSSH',
	},
	urls: [
		'https://github.com/Lynricsy/OneSSH/releases/download/v{version}/onessh_{version}_windows_amd64.zip',
		'https://github.com/Lynricsy/OneSSH/releases/download/v{version}/onessh_{version}_windows_arm64.zip',
	],
});
