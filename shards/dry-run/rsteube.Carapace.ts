export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'carapace-sh',
		repo: 'carapace-bin',
	},
	urls: [
		'https://github.com/carapace-sh/carapace-bin/releases/download/v{version}/carapace-bin_{version}_windows_amd64.zip',
	],
});
