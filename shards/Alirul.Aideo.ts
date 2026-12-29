export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Alirull18',
		repo: 'Aideo-Music-Player',
	},
	urls: [
		'https://github.com/Alirull18/Aideo-Music-Player/releases/download/v{version}/Aideo_{version}_x64-setup.exe',
	],
});
