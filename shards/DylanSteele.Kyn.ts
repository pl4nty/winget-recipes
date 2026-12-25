export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dills122',
		repo: 'kyn',
	},
	urls: [
		'https://github.com/dills122/kyn/releases/download/{github.rawTag}/kyn_{version}_windows_amd64.zip',
		'https://github.com/dills122/kyn/releases/download/{github.rawTag}/kyn_{version}_windows_arm64.zip',
	],
});
