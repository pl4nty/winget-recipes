export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erictli',
		repo: 'scratch',
	},
	urls: [
		'https://github.com/erictli/scratch/releases/download/v{version}/Scratch_{version}_x64-setup.exe',
	],
});
