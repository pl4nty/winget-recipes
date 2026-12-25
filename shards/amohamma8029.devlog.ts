export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amohamma8029',
		repo: 'devlog',
	},
	urls: [
		'https://github.com/amohamma8029/devlog/releases/download/{github.rawTag}/devlog_{version}_windows_amd64.zip',
		'https://github.com/amohamma8029/devlog/releases/download/{github.rawTag}/devlog_{version}_windows_arm64.zip',
	],
});
