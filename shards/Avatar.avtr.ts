export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jayakrishna20',
		repo: 'avatar-cli',
	},
	urls: [
		'https://github.com/Jayakrishna20/avatar-cli/releases/download/{github.rawTag}/avtr_Windows_arm64.zip',
		'https://github.com/Jayakrishna20/avatar-cli/releases/download/{github.rawTag}/avtr_Windows_x86_64.zip',
	],
});
