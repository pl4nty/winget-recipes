export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tromoSM',
		repo: 'HostTalk',
	},
	urls: [
		'https://github.com/tromoSM/HostTalk/releases/download/v{version}/Hosttalk-windows-installer.exe',
	],
});
