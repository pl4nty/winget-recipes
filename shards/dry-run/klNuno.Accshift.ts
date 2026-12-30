export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'klNuno',
		repo: 'accshift',
	},
	urls: [
		'https://github.com/klNuno/accshift/releases/download/{github.rawTag}/Accshift_{version}_x64-setup.exe',
	],
});
