export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FilenCloudDienste',
		repo: 'filen-cli',
	},
	urls: [
		'https://github.com/FilenCloudDienste/filen-cli/releases/download/v{version}/filen-cli-v{version}-win-x64.exe',
	],
});
