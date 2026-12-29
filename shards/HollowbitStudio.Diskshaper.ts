export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hollowbit-dev',
		repo: 'diskshaper',
	},
	urls: [
		'https://github.com/hollowbit-dev/diskshaper/releases/download/v{version}/Diskshaper-Setup-{version}-win-x64.exe',
	],
});
