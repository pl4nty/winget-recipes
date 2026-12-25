export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'floatpane',
		repo: 'matcha',
	},
	urls: [
		'https://github.com/floatpane/matcha/releases/download/v{version}/matcha_{version}_windows_arm64.zip',
		'https://github.com/floatpane/matcha/releases/download/v{version}/matcha_{version}_windows_amd64.zip',
	],
});
