export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'certimate-go',
		repo: 'certimate',
	},
	urls: [
		'https://github.com/certimate-go/certimate/releases/download/v{version}/certimate_v{version}_windows_amd64.zip',
		'https://github.com/certimate-go/certimate/releases/download/v{version}/certimate_v{version}_windows_arm64.zip',
	],
});
