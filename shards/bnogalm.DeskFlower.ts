export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bnogalm',
		repo: 'DeskFlower',
	},
	urls: [
		'https://github.com/bnogalm/DeskFlower/releases/download/v{version}/Deskflower-{version}-Windows-x64.msi',
	],
});
