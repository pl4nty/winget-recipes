export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prasenjeet-symon',
		repo: 'ogcode',
	},
	urls: [
		'https://github.com/prasenjeet-symon/ogcode/releases/download/v{version}/ogcode_{version}_windows_x86_64.zip',
		'https://github.com/prasenjeet-symon/ogcode/releases/download/v{version}/ogcode_{version}_windows_arm64.zip',
	],
});
