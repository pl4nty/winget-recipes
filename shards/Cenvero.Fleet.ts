export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cenvero',
		repo: 'cenvero-fleet',
	},
	urls: [
		'https://github.com/cenvero/cenvero-fleet/releases/download/{github.rawTag}/fleet_{version}_windows_amd64.zip',
		'https://github.com/cenvero/cenvero-fleet/releases/download/{github.rawTag}/fleet_{version}_windows_arm64.zip',
	],
});
