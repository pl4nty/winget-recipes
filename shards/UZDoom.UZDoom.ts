export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UZDoom',
		repo: 'UZDoom',
	},
	urls: [
		'https://github.com/UZDoom/UZDoom/releases/download/{version}/Windows-UZDoom-Release-x86_64.zip',
	],
});
