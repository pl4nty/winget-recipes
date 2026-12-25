export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BrisklyDev',
		repo: 'brisk',
	},
	urls: [
		'https://github.com/BrisklyDev/brisk/releases/download/v{version}/Brisk-v{version}-windows-x86_64.exe',
	],
});
