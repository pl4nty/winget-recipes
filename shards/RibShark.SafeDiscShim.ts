export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RibShark',
		repo: 'SafeDiscShim',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/RibShark/SafeDiscShim/releases/download/{github.rawTag}/SafeDiscShim_Setup_{version}.exe',
	],
});
