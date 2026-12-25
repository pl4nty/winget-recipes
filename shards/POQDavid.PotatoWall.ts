export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'poqdavid',
		repo: 'PotatoWall',
	},
	urls: [
		'https://github.com/poqdavid/PotatoWall/releases/download/{github.rawTag}/PotatoWall_Release_SelfContained_v{version}_x64_en-us.msi',
	],
});
