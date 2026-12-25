export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sovera-dev',
		repo: 'sovera-toolkit',
	},
	urls: [
		'https://github.com/sovera-dev/sovera-toolkit/releases/download/{github.rawTag}/pulse_{version}_windows_arm64.zip',
		'https://github.com/sovera-dev/sovera-toolkit/releases/download/{github.rawTag}/pulse_{version}_windows_amd64.zip',
	],
});
