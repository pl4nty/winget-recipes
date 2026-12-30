export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crazyrabbit0',
		repo: 'harbor',
	},
	urls: [
		'https://github.com/crazyrabbit0/harbor/releases/download/v{version}/Harbor_{version}_x64-setup.exe',
	],
});
