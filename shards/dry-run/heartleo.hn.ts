export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'heartleo',
		repo: 'hn-cli',
	},
	urls: [
		'https://github.com/heartleo/hn-cli/releases/download/v{version}/hn_{version}_windows_arm64.zip',
		'https://github.com/heartleo/hn-cli/releases/download/v{version}/hn_{version}_windows_x86_64.zip',
	],
});
