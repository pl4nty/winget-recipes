export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blacktop',
		repo: 'ipsw',
	},
	urls: [
		'https://github.com/blacktop/ipsw/releases/download/v{version}/ipswd_{version}_windows_arm64.zip',
		'https://github.com/blacktop/ipsw/releases/download/v{version}/ipswd_{version}_windows_x86_64.zip',
	],
});
