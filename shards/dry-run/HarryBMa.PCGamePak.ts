export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HarryBMa',
		repo: 'pc-gamepak',
	},
	urls: [
		'https://github.com/HarryBMa/pc-gamepak/releases/download/v{version}/pc-gamepak-{version}-windows-x86_64.zip',
	],
});
