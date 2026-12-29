export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'koodo-reader',
		repo: 'koodo-reader',
	},
	urls: [
		'https://dl.koodoreader.com/v{version}/Koodo-Reader-{version}-x64.exe',
		'https://dl.koodoreader.com/v{version}/Koodo-Reader-{version}-arm64.exe',
	],
});
