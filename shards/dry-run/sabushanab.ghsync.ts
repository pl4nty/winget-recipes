export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'samykabu',
		repo: 'ghsync',
	},
	urls: [
		'https://github.com/samykabu/ghsync/releases/download/v{version}/ghsync_{version}_windows_arm64.zip',
		'https://github.com/samykabu/ghsync/releases/download/v{version}/ghsync_{version}_windows_amd64.zip',
	],
});
