export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ni-Rou',
		repo: 'rigside',
	},
	urls: [
		'https://github.com/Ni-Rou/rigside/releases/download/v{version}/Rigside_{version}_x64-setup.exe',
	],
});
