export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '105385294',
		repo: 'SWE40006-Task-1-custom-PasswordGen',
	},
	urls: [
		'https://github.com/105385294/SWE40006-Task-1-custom-PasswordGen/releases/download/{github.rawTag}/PasswordGenSetup.msi',
	],
});
