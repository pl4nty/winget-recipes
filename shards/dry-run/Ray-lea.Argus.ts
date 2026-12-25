export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ray-lea',
		repo: 'Argus',
	},
	urls: [
		'https://github.com/Ray-lea/Argus/releases/download/v{version}/Argus_{version}_x64-setup.exe',
	],
});
