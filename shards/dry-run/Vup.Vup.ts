export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vup-app',
		repo: 'vup',
	},
	urls: [
		'https://github.com/vup-app/vup/releases/download/v{version}/Vup-{version}-BETA-Windows-Installer.exe',
	],
});
