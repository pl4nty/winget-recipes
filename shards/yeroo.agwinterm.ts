export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yeroo',
		repo: 'agwinterm',
	},
	urls: [
		'https://github.com/yeroo/agwinterm/releases/download/v{version}/agwinterm-setup-{version}.exe',
	],
});
