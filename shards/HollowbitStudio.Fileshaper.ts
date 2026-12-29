export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hollowbit-dev',
		repo: 'fileshaper',
	},
	urls: [
		'https://github.com/hollowbit-dev/fileshaper/releases/download/v{version}/Fileshaper-Setup-{version}-win-x64.exe',
	],
});
