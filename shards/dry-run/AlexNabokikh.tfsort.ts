export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlexNabokikh',
		repo: 'tfsort',
	},
	urls: [
		'https://github.com/AlexNabokikh/tfsort/releases/download/v{version}/tfsort_{version}_windows_amd64.zip',
		'https://github.com/AlexNabokikh/tfsort/releases/download/v{version}/tfsort_{version}_windows_arm64.zip',
	],
});
