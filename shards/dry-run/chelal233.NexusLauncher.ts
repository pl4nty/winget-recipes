export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chelal233',
		repo: 'dsh-nexus',
	},
	urls: [
		'https://github.com/chelal233/dsh-nexus/releases/download/v{version}/dsh-nexus_{version}_windows_x64.exe',
		'https://github.com/chelal233/dsh-nexus/releases/download/v{version}/dsh-nexus_{version}_windows_arm64.exe',
	],
});
