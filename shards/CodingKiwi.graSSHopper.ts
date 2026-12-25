export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Coding-Kiwi',
		repo: 'graSSHopper',
	},
	urls: [
		'https://github.com/Coding-Kiwi/graSSHopper/releases/download/{github.rawTag}/graSSHopper.Setup.{version}.exe',
	],
});
