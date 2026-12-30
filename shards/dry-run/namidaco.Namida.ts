export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'namidaco',
		repo: 'namida',
	},
	urls: [
		'https://github.com/namidaco/namida/releases/download/v{version}/Namida-x86_64-{version}-Installer.exe',
	],
});
