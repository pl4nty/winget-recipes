export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kado-so',
		repo: 'cin',
	},
	urls: [
		'https://github.com/kado-so/cin/releases/download/{github.rawTag}/cin_{version}_windows_amd64.zip',
		'https://github.com/kado-so/cin/releases/download/{github.rawTag}/cin_{version}_windows_arm64.zip',
	],
});
