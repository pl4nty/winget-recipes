export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kieirra',
		repo: 'murmure',
	},
	urls: ['https://github.com/Kieirra/murmure/releases/download/{version}/Murmure_x64.msi'],
});
