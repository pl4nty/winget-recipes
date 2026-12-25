export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jeromeherrman',
		repo: 'VPinCommander',
	},
	urls: [
		'https://github.com/jeromeherrman/VPinCommander/releases/download/v{version}/VPinCommander-v{version}-win-x64.zip',
	],
});
