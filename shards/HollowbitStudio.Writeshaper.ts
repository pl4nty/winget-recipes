export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hollowbit-dev',
		repo: 'writeshaper',
	},
	urls: [
		'https://github.com/hollowbit-dev/writeshaper/releases/download/v{version}/Writeshaper-Setup-{version}-win-x64.exe',
	],
});
