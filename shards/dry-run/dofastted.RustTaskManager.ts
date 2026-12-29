export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dofastted',
		repo: 'rtm',
	},
	urls: [
		'https://github.com/dofastted/rtm/releases/download/v{version}/rtm-{version}-windows-x64-setup.exe',
		'https://github.com/dofastted/rtm/releases/download/v{version}/rtm-{version}-windows-arm64-setup.exe',
	],
});
