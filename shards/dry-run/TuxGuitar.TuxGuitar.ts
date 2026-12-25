export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'helge17',
		repo: 'tuxguitar',
	},
	urls: [
		'https://github.com/helge17/tuxguitar/releases/download/{version}/tuxguitar-{version}-windows-swt-x86_64-installer.exe',
	],
});
