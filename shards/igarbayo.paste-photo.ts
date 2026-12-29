export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'igarbayo',
		repo: 'paste-photo',
	},
	urls: [
		'https://github.com/igarbayo/paste-photo/releases/download/v{version}/paste-photo-setup-{version}.exe',
	],
});
