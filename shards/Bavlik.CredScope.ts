export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bavlik',
		repo: 'CredScope',
	},
	urls: [
		'https://github.com/Bavlik/CredScope/releases/download/{github.rawTag}/credscope_{version}_windows_amd64.zip',
		'https://github.com/Bavlik/CredScope/releases/download/{github.rawTag}/credscope_{version}_windows_arm64.zip',
	],
});
