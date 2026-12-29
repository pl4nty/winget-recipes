export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sonyarianto',
		repo: 'santui',
	},
	urls: [
		'https://github.com/sonyarianto/santui/releases/download/{github.rawTag}/santui-setup.exe',
	],
});
