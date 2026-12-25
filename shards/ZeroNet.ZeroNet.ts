export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HelloZeroNet',
		repo: 'ZeroNet',
	},
	urls: [
		'https://github.com/HelloZeroNet/ZeroNet-win/archive/dist-win64/ZeroNet-win-dist-win64.zip',
	],
});
