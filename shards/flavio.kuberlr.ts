export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flavio',
		repo: 'kuberlr',
	},
	urls: [
		'https://github.com/flavio/kuberlr/releases/download/v{version}/kuberlr_{version}_windows_amd64.zip',
		'https://github.com/flavio/kuberlr/releases/download/v{version}/kuberlr_{version}_windows_arm64.zip',
	],
});
