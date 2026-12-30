export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HellterEnjoy',
		repo: 'Lilo',
	},
	urls: [
		'https://github.com/HellterEnjoy/Lilo/releases/download/{github.rawTag}/Lilo-{version}-windows-x64-setup.exe',
	],
});
