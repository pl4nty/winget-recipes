export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Automattic',
		repo: 'wp-desktop',
	},
	urls: [
		'https://github.com/Automattic/wp-desktop/releases/download/v{version}/wordpress.com-win32-setup-{version}.exe',
	],
});
