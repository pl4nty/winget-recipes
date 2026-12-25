export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CelikE',
		repo: 'soko',
	},
	urls: [
		'https://github.com/CelikE/soko/releases/download/v{version}/soko_{version}_windows_amd64.zip',
		'https://github.com/CelikE/soko/releases/download/v{version}/soko_{version}_windows_arm64.zip',
	],
});
