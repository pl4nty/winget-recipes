export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JDE-Projects',
		repo: 'Simple-SFTP-Server',
	},
	urls: [
		'https://github.com/JDE-Projects/Simple-SFTP-Server/releases/download/{github.rawTag}/SimpleSFTPServer-v{version}-setup.exe',
	],
});
