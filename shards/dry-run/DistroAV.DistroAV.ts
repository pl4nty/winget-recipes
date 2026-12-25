export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DistroAV',
		repo: 'DistroAV',
	},
	urls: [
		'https://github.com/DistroAV/DistroAV/releases/download/{version}/distroav-{version}-windows-x64-Installer.exe',
	],
});
