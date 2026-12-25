export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heartleo',
		repo: 'subtrans',
	},
	urls: [
		'https://github.com/heartleo/subtrans/releases/download/{github.rawTag}/subtrans_{version}_windows_arm64.zip',
		'https://github.com/heartleo/subtrans/releases/download/{github.rawTag}/subtrans_{version}_windows_x86_64.zip',
	],
});
