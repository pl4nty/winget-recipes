export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fahrim',
		repo: 'whisperlane',
	},
	urls: [
		'https://github.com/fahrim/whisperlane/releases/download/v{version}/Whisperlane_{version}_x64-setup.exe',
	],
});
