export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SambuddhaRoy',
		repo: 'Verza-Next-releases',
	},
	urls: [
		'https://github.com/SambuddhaRoy/Verza-Next-releases/releases/download/v{version}/VerzaNext_{version}_x64-setup.exe',
	],
});
