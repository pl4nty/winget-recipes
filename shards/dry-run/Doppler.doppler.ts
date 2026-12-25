export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DopplerHQ',
		repo: 'cli',
	},
	urls: [
		'https://github.com/DopplerHQ/cli/releases/download/{version}/doppler_{version}_windows_arm64.zip',
		'https://github.com/DopplerHQ/cli/releases/download/{version}/doppler_{version}_windows_amd64.zip',
	],
});
