export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Apps2Samsung',
		repo: 'Apps2Samsung',
	},
	urls: [
		'https://github.com/Apps2Samsung/Apps2Samsung/releases/download/v{version}/Jellyfin2Samsung-v{version}-win-x64.msi',
	],
});
