export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WhoIsMars',
		repo: 'linerfm-releases',
	},
	urls: [
		'https://github.com/WhoIsMars/linerfm-releases/releases/download/v{version}/LinerFM_{version}_x64-setup.exe',
	],
});
