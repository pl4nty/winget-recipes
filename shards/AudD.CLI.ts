export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AudDMusic',
		repo: 'audd-cli',
	},
	urls: [
		'https://github.com/AudDMusic/audd-cli/releases/download/v{version}/audd_{version}_windows_arm64.zip',
		'https://github.com/AudDMusic/audd-cli/releases/download/v{version}/audd_{version}_windows_amd64.zip',
	],
});
