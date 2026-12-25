export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Git-Revenge',
		repo: 'GitRevenge',
	},
	urls: [
		'https://github.com/Git-Revenge/GitRevenge/releases/download/{github.rawTag}/GitRevenge-{version}-windows-amd64-installer.exe',
	],
});
