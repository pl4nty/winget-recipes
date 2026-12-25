export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'internxt',
		repo: 'drive-desktop',
	},
	urls: [
		'https://github.com/internxt/drive-desktop/releases/download/v{version}/Internxt-Setup-{version}.exe',
	],
});
