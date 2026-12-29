export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RaptorTwentyOne',
		repo: 'Anabolic',
	},
	urls: [
		'https://github.com/RaptorTwentyOne/Anabolic/releases/download/v{version}/anabolic-v{version}-windows-x64.msi',
	],
});
