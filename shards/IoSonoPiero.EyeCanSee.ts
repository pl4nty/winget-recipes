export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IoSonoPiero',
		repo: 'eyecansee',
	},
	urls: [
		'https://github.com/IoSonoPiero/eyecansee/releases/download/v{version}/EyeCanSee-{version}-windows-x64-setup.exe',
	],
});
