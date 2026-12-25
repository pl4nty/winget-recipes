export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PCSX2',
		repo: 'pcsx2',
	},
	urls: [
		'https://github.com/PCSX2/pcsx2/releases/download/v{version}/pcsx2-v{version}-windows-x64-installer.exe',
	],
});
