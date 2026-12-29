export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mopra',
		repo: 'horadric.dev',
	},
	urls: [
		'https://github.com/Mopra/horadric.dev/releases/download/v{version}/horadric-x64.zip',
	],
});
