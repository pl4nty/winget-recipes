export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mattermost',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/mattermost/desktop/releases/download/v{version}/mattermost-desktop-{version}-win-x64.msi',
		'https://github.com/mattermost/desktop/releases/download/v{version}/mattermost-desktop-{version}-win-arm64.msi',
	],
});
