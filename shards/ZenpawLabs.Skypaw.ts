export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zenpaw-labs',
		repo: 'skypaw',
	},
	urls: [
		'https://github.com/zenpaw-labs/skypaw/releases/download/v{version}/skypaw_windows_amd64.exe',
		'https://github.com/zenpaw-labs/skypaw/releases/download/v{version}/skypaw_windows_arm64.exe',
	],
});
