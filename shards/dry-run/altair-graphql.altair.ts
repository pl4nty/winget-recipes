export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'altair-graphql',
		repo: 'altair',
	},
	urls: [
		'https://github.com/altair-graphql/altair/releases/download/v{version}/altair_{version}_x64_win.exe',
	],
});
