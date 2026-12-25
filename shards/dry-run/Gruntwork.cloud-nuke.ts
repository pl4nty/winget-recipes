export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gruntwork-io',
		repo: 'cloud-nuke',
	},
	urls: [
		'https://github.com/gruntwork-io/cloud-nuke/releases/download/v{version}/cloud-nuke_windows_386.exe',
		'https://github.com/gruntwork-io/cloud-nuke/releases/download/v{version}/cloud-nuke_windows_amd64.exe',
	],
});
