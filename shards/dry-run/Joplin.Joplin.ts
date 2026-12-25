export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'laurent22',
		repo: 'joplin',
	},
	urls: [
		'https://github.com/laurent22/joplin/releases/download/v{version}/Joplin-Setup-{version}.exe',
	],
});
