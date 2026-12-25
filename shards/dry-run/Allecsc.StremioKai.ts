export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'allecsc',
		repo: 'Stremio-Kai',
	},
	urls: [
		'https://github.com/allecsc/Stremio-Kai/releases/download/v{version}/StremioKai_v{version}_Setup.exe',
	],
});
