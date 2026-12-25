export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-cli-collective',
		repo: 'spotify-cli',
	},
	urls: [
		'https://github.com/open-cli-collective/spotify-cli/releases/download/v{version}/sptfy_v{version}_windows_amd64.zip',
		'https://github.com/open-cli-collective/spotify-cli/releases/download/v{version}/sptfy_v{version}_windows_arm64.zip',
	],
});
