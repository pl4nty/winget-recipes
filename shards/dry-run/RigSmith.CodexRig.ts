export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rigsmith',
		repo: 'rigsmith',
	},
	urls: [
		'https://github.com/rigsmith/rigsmith/releases/download/{github.rawTag}/codexrig_{version}_windows_amd64.zip',
		'https://github.com/rigsmith/rigsmith/releases/download/{github.rawTag}/codexrig_{version}_windows_arm64.zip',
	],
});
