export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Threadlines',
		repo: 'threadlines',
	},
	urls: [
		'https://github.com/Threadlines/threadlines/releases/download/v{version}/Threadlines-{version}-win-x64.exe',
	],
});
