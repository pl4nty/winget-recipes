export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skylot',
		repo: 'jadx',
	},
	urls: ['https://github.com/skylot/jadx/releases/download/v{version}/jadx-gui-{version}-win.zip'],
});
