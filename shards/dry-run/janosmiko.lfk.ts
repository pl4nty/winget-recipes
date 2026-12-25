export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'janosmiko',
		repo: 'lfk',
	},
	urls: [
		'https://github.com/janosmiko/lfk/releases/download/v{version}/lfk_{version}_windows_arm64.zip',
		'https://github.com/janosmiko/lfk/releases/download/v{version}/lfk_{version}_windows_amd64.zip',
	],
});
