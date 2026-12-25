export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abhimanyu003',
		repo: 'sttr',
	},
	urls: [
		'https://github.com/abhimanyu003/sttr/releases/download/{github.rawTag}/sttr_Windows_arm64.zip',
		'https://github.com/abhimanyu003/sttr/releases/download/{github.rawTag}/sttr_Windows_i386.zip',
		'https://github.com/abhimanyu003/sttr/releases/download/{github.rawTag}/sttr_Windows_x86_64.zip',
	],
});
