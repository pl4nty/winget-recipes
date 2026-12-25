export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'terreng',
		repo: 'simple-web-server',
	},
	urls: [
		'https://github.com/terreng/simple-web-server/releases/download/v{version}/Simple-Web-Server-Installer-{version}-ia32.exe',
		'https://github.com/terreng/simple-web-server/releases/download/v{version}/Simple-Web-Server-Installer-{version}-x64.exe',
		'https://github.com/terreng/simple-web-server/releases/download/v{version}/Simple-Web-Server-Installer-{version}-arm64.exe',
	],
});
