export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aleab',
		repo: 'toastify',
	},
	urls: [
		'https://github.com/aleab/toastify/releases/download/{github.rawTag}/ToastifyInstaller.exe',
	],
});
