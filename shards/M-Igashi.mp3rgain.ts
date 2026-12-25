export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M-Igashi',
		repo: 'mp3rgain',
	},
	urls: [
		'https://github.com/M-Igashi/mp3rgain/releases/download/v{version}/mp3rgain-v{version}-windows-x86_64.zip',
		'https://github.com/M-Igashi/mp3rgain/releases/download/v{version}/mp3rgain-v{version}-windows-arm64.zip',
	],
});
