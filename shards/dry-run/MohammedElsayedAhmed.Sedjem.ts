export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MohammedEl-sayedAhmed',
		repo: 'sedjem',
	},
	urls: [
		'https://github.com/MohammedEl-sayedAhmed/sedjem/releases/download/v{version}/Sedjem-{version}-setup.exe',
	],
});
