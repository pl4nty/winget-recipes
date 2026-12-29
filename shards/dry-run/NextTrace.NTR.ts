export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nxtrace',
		repo: 'NTrace-core',
	},
	urls: [
		'https://github.com/nxtrace/NTrace-core/releases/download/v{version}/ntr_windows_386.exe',
		'https://github.com/nxtrace/NTrace-core/releases/download/v{version}/ntr_windows_amd64.exe',
		'https://github.com/nxtrace/NTrace-core/releases/download/v{version}/ntr_windows_arm64.exe',
	],
});
