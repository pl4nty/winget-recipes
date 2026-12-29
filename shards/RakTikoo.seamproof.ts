export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'seamproof',
	},
	urls: [
		'https://github.com/RakTikoo/seamproof/releases/download/v{version}/seamproof.exe',
	],
});
