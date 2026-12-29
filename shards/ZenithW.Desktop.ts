export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'boranseasonnew',
		repo: 'zenithw',
	},
	urls: [
		'https://github.com/boranseasonnew/zenithw/releases/download/v{version}/Zenith-{version}-Windows-x64-Setup.exe',
		'https://github.com/boranseasonnew/zenithw/releases/download/v{version}/Zenith-{version}-Windows-arm64-Setup.exe',
	],
});
