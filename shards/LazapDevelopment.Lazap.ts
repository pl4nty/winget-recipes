export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lazap-Development',
		repo: 'Lazap',
	},
	urls: [
		'https://github.com/Lazap-Development/Lazap/releases/download/{github.rawTag}/Lazap-{version}-x86_64.msi',
	],
});
