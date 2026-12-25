export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LSXPrime',
		repo: 'ProseFlow',
	},
	urls: [
		'https://github.com/LSXPrime/ProseFlow/releases/download/v{version}/ProseFlow-win-x64-Setup.exe',
	],
});
