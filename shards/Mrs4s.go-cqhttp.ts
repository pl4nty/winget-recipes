export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mrs4s',
		repo: 'go-cqhttp',
	},
	urls: [
		'https://github.com/Mrs4s/go-cqhttp/releases/download/{github.rawTag}/go-cqhttp_windows_386.exe',
		'https://github.com/Mrs4s/go-cqhttp/releases/download/{github.rawTag}/go-cqhttp_windows_amd64.exe',
		'https://github.com/Mrs4s/go-cqhttp/releases/download/{github.rawTag}/go-cqhttp_windows_armv7.exe',
		'https://github.com/Mrs4s/go-cqhttp/releases/download/{github.rawTag}/go-cqhttp_windows_arm64.exe',
	],
});
