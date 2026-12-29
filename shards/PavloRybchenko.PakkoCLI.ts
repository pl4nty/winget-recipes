export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pakkoapp-oss',
		repo: 'pakko',
	},
	urls: [
		'https://github.com/pakkoapp-oss/pakko/releases/download/v{version}/pakko-win-x64.zip',
		'https://github.com/pakkoapp-oss/pakko/releases/download/v{version}/pakko-win-arm64.zip',
	],
});
