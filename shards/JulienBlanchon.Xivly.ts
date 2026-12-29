export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'julien-blanchon',
		repo: 'xivly',
	},
	urls: [
		'https://github.com/julien-blanchon/xivly/releases/download/v{version}/Xivly_{version}_x64-setup.exe',
	],
});
