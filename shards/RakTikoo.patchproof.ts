export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'patchproof',
	},
	urls: [
		'https://github.com/RakTikoo/patchproof/releases/download/v{version}/patchproof.exe',
	],
});
