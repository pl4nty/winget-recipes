export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'greenfield-inc',
		repo: 'Pane',
	},
	urls: [
		'https://github.com/greenfield-inc/Pane/releases/download/v{version}/Pane-{version}-Windows-x64.exe',
		'https://github.com/greenfield-inc/Pane/releases/download/v{version}/Pane-{version}-Windows-arm64.exe',
	],
});
