export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roeehrl',
		repo: 'hopsesh',
	},
	urls: [
		'https://github.com/roeehrl/hopsesh/releases/download/v{version}/hopsesh_{version}_windows_amd64.zip',
		'https://github.com/roeehrl/hopsesh/releases/download/v{version}/hopsesh_{version}_windows_arm64.zip',
	],
});
