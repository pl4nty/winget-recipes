export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Infisical',
		repo: 'cli',
	},
	urls: [
		'https://github.com/Infisical/cli/releases/download/v{version}/cli_{version}_windows_arm64.zip',
		'https://github.com/Infisical/cli/releases/download/v{version}/cli_{version}_windows_amd64.zip',
	],
});
