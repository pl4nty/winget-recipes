export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'google-cli',
	},
	urls: [
		'https://github.com/open-cli-collective/google-cli/releases/download/v{version}/gro_v{version}_windows_amd64.zip',
		'https://github.com/open-cli-collective/google-cli/releases/download/v{version}/gro_v{version}_windows_arm64.zip',
	],
});
