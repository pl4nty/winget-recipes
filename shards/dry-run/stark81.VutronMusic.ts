export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stark81',
		repo: 'VutronMusic',
	},
	urls: [
		'https://github.com/stark81/VutronMusic/releases/download/v{version}/VutronMusic-{version}_win_x64.exe',
		'https://github.com/stark81/VutronMusic/releases/download/v{version}/VutronMusic-{version}_win_arm64.exe',
	],
});
