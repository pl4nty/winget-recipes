export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robinovitch61',
		repo: 'jeeves',
	},
	urls: [
		'https://github.com/robinovitch61/jeeves/releases/download/{github.rawTag}/jeeves_{version}_Windows_arm64.zip',
		'https://github.com/robinovitch61/jeeves/releases/download/{github.rawTag}/jeeves_{version}_Windows_i386.zip',
		'https://github.com/robinovitch61/jeeves/releases/download/{github.rawTag}/jeeves_{version}_Windows_x86_64.zip',
	],
});
