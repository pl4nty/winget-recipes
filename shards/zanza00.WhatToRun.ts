export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zanza00',
		repo: 'what-to-run',
	},
	urls: [
		'https://github.com/zanza00/what-to-run/releases/download/v{version}/what-to-run_{version}_windows_arm64.zip',
		'https://github.com/zanza00/what-to-run/releases/download/v{version}/what-to-run_{version}_windows_amd64.zip',
	],
});
