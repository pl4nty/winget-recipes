export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deepviewsdev',
		repo: 'dictivo-releases',
	},
	urls: [
		'https://github.com/deepviewsdev/dictivo-releases/releases/download/v{version}/Dictivo_{version}_x64-setup.exe',
	],
});
