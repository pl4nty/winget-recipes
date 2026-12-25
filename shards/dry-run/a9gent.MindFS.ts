export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'a9gent',
		repo: 'mindfs',
	},
	urls: [
		'https://github.com/a9gent/mindfs/releases/download/v{version}/mindfs_v{version}_windows_amd64.zip',
		'https://github.com/a9gent/mindfs/releases/download/v{version}/mindfs_v{version}_windows_arm64.zip',
	],
});
