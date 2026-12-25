export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shanselman',
		repo: 'MaximizeToVirtualDesktop',
	},
	urls: [
		'https://github.com/shanselman/MaximizeToVirtualDesktop/releases/download/{github.rawTag}/MaximizeToVirtualDesktop-v{version}-win-arm64.zip',
		'https://github.com/shanselman/MaximizeToVirtualDesktop/releases/download/{github.rawTag}/MaximizeToVirtualDesktop-v{version}-win-x64.zip',
	],
});
