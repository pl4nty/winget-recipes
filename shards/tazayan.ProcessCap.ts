export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tazayan',
		repo: 'ProcessCap',
	},
	urls: [
		'https://github.com/tazayan/ProcessCap/releases/download/v{version}/ProcessCap-{version}-win-x86.zip',
		'https://github.com/tazayan/ProcessCap/releases/download/v{version}/ProcessCap-{version}-win-x64.zip',
		'https://github.com/tazayan/ProcessCap/releases/download/v{version}/ProcessCap-{version}-win-arm64.zip',
	],
});
