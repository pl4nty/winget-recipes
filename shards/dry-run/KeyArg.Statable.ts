export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'key-arg',
		repo: 'statable-cli',
	},
	urls: [
		'https://github.com/key-arg/statable-cli/releases/download/v{version}/statable_{version}_windows_arm64.zip',
		'https://github.com/key-arg/statable-cli/releases/download/v{version}/statable_{version}_windows_amd64.zip',
	],
});
