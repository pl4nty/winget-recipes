export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mjishnu',
		repo: 'alt-app-installer-cli',
	},
	urls: [
		'https://github.com/mjishnu/alt-app-installer-cli/releases/download/v{version}/altappinstaller-v{version}.exe',
	],
});
