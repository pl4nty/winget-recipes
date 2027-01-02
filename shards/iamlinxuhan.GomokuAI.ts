export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iamlinxuhan',
		repo: 'GomokuAI',
	},
	urls: [
		'https://github.com/iamlinxuhan/GomokuAI/releases/download/v{version}/GomokuAI_Windows_amd_x86_64_setup.exe',
	],
});
