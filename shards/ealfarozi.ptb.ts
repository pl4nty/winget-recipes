export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ealfarozi',
		repo: 'ptb-cli',
	},
	urls: [
		'https://github.com/ealfarozi/ptb-cli/releases/download/v{version}/ptb_{version}_windows_arm64.zip',
		'https://github.com/ealfarozi/ptb-cli/releases/download/v{version}/ptb_{version}_windows_amd64.zip',
	],
});
