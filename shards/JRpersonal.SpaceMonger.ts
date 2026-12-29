export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JRpersonal',
		repo: 'spacemonger',
	},
	urls: [
		'https://github.com/JRpersonal/spacemonger/releases/download/v{version}/SpaceMonger-x64.exe',
		'https://github.com/JRpersonal/spacemonger/releases/download/v{version}/SpaceMonger-arm64.exe',
		'https://github.com/JRpersonal/spacemonger/releases/download/v{version}/SpaceMonger-x86.exe',
	],
});
