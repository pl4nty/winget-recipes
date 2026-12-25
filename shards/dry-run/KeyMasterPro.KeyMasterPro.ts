export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zsanya322-maker',
		repo: 'keymaster-pro',
	},
	urls: [
		'https://github.com/zsanya322-maker/keymaster-pro/releases/download/v{version}/KeyMaster-Pro_{version}_x64-setup.exe',
	],
});
