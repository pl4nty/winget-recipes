export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NanmiCoder',
		repo: 'cc-haha',
	},
	urls: [
		'https://github.com/NanmiCoder/cc-haha/releases/download/v{version}/Claude-Code-Haha-{version}-Windows-x64-Setup.exe',
		'https://github.com/NanmiCoder/cc-haha/releases/download/v{version}/Claude-Code-Haha-{version}-Windows-arm64-Setup.exe',
	],
});
