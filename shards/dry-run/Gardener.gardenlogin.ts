export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gardener',
		repo: 'gardenlogin',
	},
	urls: [
		'https://github.com/gardener/gardenlogin/releases/download/v{version}/gardenlogin_windows_amd64.exe',
	],
});
