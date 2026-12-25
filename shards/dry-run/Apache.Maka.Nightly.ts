export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'apache',
		repo: 'maka',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^v(?=\d+(?:\.\d+)+-dev\.)/,
	},
	urls: ['https://github.com/apache/maka/releases/download/v{version}/Maka-{version}-win-x64.exe'],
});
