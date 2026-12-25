export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roshad',
		repo: 'Ro-s-ChronoTrace',
	},
	urls: [
		'https://github.com/roshad/Ro-s-ChronoTrace/releases/download/v{version}/Ros.ChronoTrace_{version}_x64-setup.exe',
	],
});
