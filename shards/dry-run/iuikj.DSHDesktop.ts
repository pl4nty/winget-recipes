export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iuikj',
		repo: 'dsh-desktop',
	},
	urls: [
		'https://github.com/iuikj/dsh-desktop/releases/download/v{version}/dsh-desktop-setup-{version}.exe',
	],
});
