export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lin-ycv',
		repo: 'EverythingPowerToys',
	},
	urls: [
		'https://github.com/lin-ycv/EverythingPowerToys/releases/download/v{version}/EverythingPT-{version}-x64.exe',
		'https://github.com/lin-ycv/EverythingPowerToys/releases/download/v{version}/EverythingPT-{version}-ARM64.exe',
	],
});
