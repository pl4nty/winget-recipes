export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'natdal-works',
		repo: 'natdal-releases',
	},
	urls: [
		'https://github.com/natdal-works/natdal-releases/releases/download/v{version}/natdal_{version}_x64-setup.exe',
	],
});
