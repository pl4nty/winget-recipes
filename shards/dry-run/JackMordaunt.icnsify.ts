export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JackMordaunt',
		repo: 'icns',
	},
	urls: [
		'https://github.com/JackMordaunt/icns/releases/download/v{version}/icns_{version}_windows_386.zip',
		'https://github.com/JackMordaunt/icns/releases/download/v{version}/icns_{version}_windows_amd64.zip',
		'https://github.com/JackMordaunt/icns/releases/download/v{version}/icns_{version}_windows_arm64.zip',
	],
});
