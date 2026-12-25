export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hiddify',
		repo: 'hiddify-app',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/hiddify/hiddify-app/releases/download/{github.rawTag}/Hiddify-Windows-Setup-x64.exe',
	],
});
