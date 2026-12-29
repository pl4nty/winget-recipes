export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TV-Rename',
		repo: 'tvrename',
	},
	urls: [
		'https://github.com/TV-Rename/tvrename/releases/download/v{version}/TVRename-v{version}-Installer.exe',
	],
});
