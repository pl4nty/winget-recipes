export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gardener',
		repo: 'gardenctl-v2',
	},
	urls: [
		'https://github.com/gardener/gardenctl-v2/releases/download/v{version}/gardenctl_v2_windows_amd64.exe',
	],
});
