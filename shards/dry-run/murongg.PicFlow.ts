export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'murongg',
		repo: 'PicFlow',
	},
	urls: [
		'https://github.com/murongg/PicFlow/releases/download/v{version}/picflow-setup-{version}-amd64.exe',
	],
});
