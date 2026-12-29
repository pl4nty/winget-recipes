export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M4elstr0m',
		repo: 'gophoner',
	},
	urls: [
		'https://github.com/M4elstr0m/gophoner/releases/download/v{version}/gophoner_{version}_windows_arm64.zip',
		'https://github.com/M4elstr0m/gophoner/releases/download/v{version}/gophoner_{version}_windows_amd64.zip',
	],
});
