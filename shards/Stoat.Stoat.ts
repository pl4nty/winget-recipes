export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stoatchat',
		repo: 'for-desktop',
	},
	urls: [
		'https://github.com/stoatchat/for-desktop/releases/download/v{version}/stoat-desktop-setup.exe',
	],
});
