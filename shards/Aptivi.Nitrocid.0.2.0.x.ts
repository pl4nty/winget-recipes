export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aptivi',
		repo: 'Nitrocid',
		method: 'api-sort',
		tagRegex: /^v(?=0\.2\.0\.\d+$)/,
	},
	urls: [
		'https://github.com/Aptivi/Nitrocid/releases/download/{github.rawTag}/nitrocid-win-arm64-installer.exe',
		'https://github.com/Aptivi/Nitrocid/releases/download/{github.rawTag}/nitrocid-win-x64-installer.exe',
	],
});
