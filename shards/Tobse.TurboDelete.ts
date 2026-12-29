export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TobseF',
		repo: 'turbo-delete',
	},
	urls: [
		'https://github.com/TobseF/turbo-delete/releases/download/{version}/Turbo-Delete-Install.exe',
	],
});
