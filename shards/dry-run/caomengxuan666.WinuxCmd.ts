export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unixwin',
		repo: 'WinuxCmd',
	},
	urls: [
		'https://github.com/unixwin/WinuxCmd/releases/download/v{version}/WinuxCmd-{version}-win-x64.zip',
		'https://github.com/unixwin/WinuxCmd/releases/download/v{version}/WinuxCmd-{version}-win-arm64.zip',
	],
});
