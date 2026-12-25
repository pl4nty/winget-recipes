export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unimails',
		repo: 'unimail-client',
	},
	urls: [
		'https://github.com/unimails/unimail-client/releases/download/v{version}/unimail-client_windows_386.zip',
		'https://github.com/unimails/unimail-client/releases/download/v{version}/unimail-client_windows_amd64.zip',
		'https://github.com/unimails/unimail-client/releases/download/v{version}/unimail-client_windows_arm64.zip',
	],
});
