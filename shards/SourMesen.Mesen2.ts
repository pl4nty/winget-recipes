export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SourMesen',
		repo: 'Mesen2',
	},
	urls: [
		'https://github.com/SourMesen/Mesen2/releases/download/{version}/Mesen_{version}_Windows.zip',
	],
});
