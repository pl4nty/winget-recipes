export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Arihant25',
		repo: 'Chargle',
	},
	urls: [
		'https://github.com/Arihant25/Chargle/releases/download/v{version}/Chargle-{version}-win-x64.zip',
		'https://github.com/Arihant25/Chargle/releases/download/v{version}/Chargle-{version}-win-arm64.zip',
	],
});
