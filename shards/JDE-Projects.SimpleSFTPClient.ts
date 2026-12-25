export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JDE-Projects',
		repo: 'Simple-SFTP-Client',
	},
	urls: [
		'https://github.com/JDE-Projects/Simple-SFTP-Client/releases/download/{github.rawTag}/SimpleSFTPClient-v{version}-setup.exe',
	],
});
