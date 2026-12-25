export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EmoFa',
		repo: 'tsuzuki',
	},
	urls: [
		'https://github.com/EmoFa/tsuzuki/releases/download/{github.rawTag}/tsuzuki_{version}_windows_arm64.zip',
		'https://github.com/EmoFa/tsuzuki/releases/download/{github.rawTag}/tsuzuki_{version}_windows_amd64.zip',
	],
});
