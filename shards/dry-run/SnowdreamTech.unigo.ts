export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snowdreamtech',
		repo: 'unigo',
	},
	urls: [
		'https://github.com/snowdreamtech/unigo/releases/download/v{version}/unigo_{version}_windows_386.zip',
		'https://github.com/snowdreamtech/unigo/releases/download/v{version}/unigo_{version}_windows_arm64.zip',
		'https://github.com/snowdreamtech/unigo/releases/download/v{version}/unigo_{version}_windows_amd64.zip',
	],
});
