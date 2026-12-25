export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thoughtworks',
		repo: 'talisman',
	},
	urls: [
		'https://github.com/thoughtworks/talisman/releases/download/v{version}/talisman_windows_386.exe',
		'https://github.com/thoughtworks/talisman/releases/download/v{version}/talisman_windows_amd64.exe',
		'https://github.com/thoughtworks/talisman/releases/download/v{version}/talisman_windows_arm64.exe',
	],
});
