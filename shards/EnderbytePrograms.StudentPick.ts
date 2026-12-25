export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Enderbyte09',
		repo: 'StudentPick',
	},
	urls: [
		'https://github.com/Enderbyte09/StudentPick/releases/download/{github.rawTag}/studentpick-setup-{github.rawTag}.exe',
	],
});
