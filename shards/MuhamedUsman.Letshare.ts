export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MuhamedUsman',
		repo: 'letshare',
	},
	urls: [
		'https://github.com/MuhamedUsman/letshare/releases/download/v{version}/letshare_Windows_x86_64.zip',
		'https://github.com/MuhamedUsman/letshare/releases/download/v{version}/letshare_Windows_arm64.zip',
	],
});
