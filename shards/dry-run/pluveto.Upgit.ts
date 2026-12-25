export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pluveto',
		repo: 'upgit',
	},
	urls: [
		'https://github.com/pluveto/upgit/releases/download/v{version}/upgit_win_386.zip',
		'https://github.com/pluveto/upgit/releases/download/v{version}/upgit_win_amd64.zip',
		'https://github.com/pluveto/upgit/releases/download/v{version}/upgit_win_arm64.zip',
	],
});
