export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heartleo',
		repo: 'zlib',
	},
	urls: [
		'https://github.com/heartleo/zlib/releases/download/v{version}/zlib_{version}_windows_arm64.zip',
		'https://github.com/heartleo/zlib/releases/download/v{version}/zlib_{version}_windows_x86_64.zip',
	],
});
