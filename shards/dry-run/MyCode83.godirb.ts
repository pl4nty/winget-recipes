export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MyCode83',
		repo: 'godirb',
	},
	urls: [
		'https://github.com/MyCode83/godirb/releases/download/v{version}/godirb_{version}_windows_386.zip',
		'https://github.com/MyCode83/godirb/releases/download/v{version}/godirb_{version}_windows_amd64.zip',
		'https://github.com/MyCode83/godirb/releases/download/v{version}/godirb_{version}_windows_arm64.zip',
	],
});
