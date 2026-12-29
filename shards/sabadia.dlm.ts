export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sabadia',
		repo: 'dlm-server',
	},
	urls: [
		'https://github.com/sabadia/dlm-server/releases/download/v{version}/dlm_{version}_windows_arm64.zip',
		'https://github.com/sabadia/dlm-server/releases/download/v{version}/dlm_{version}_windows_amd64.zip',
	],
});
