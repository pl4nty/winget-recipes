export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xevrion',
		repo: 'hatchzip',
	},
	urls: [
		'https://github.com/xevrion/hatchzip/releases/download/v{version}/HatchZip-x64-setup.exe',
	],
});
