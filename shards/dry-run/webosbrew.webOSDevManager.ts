export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'webosbrew',
		repo: 'dev-manager-desktop',
	},
	urls: [
		'https://github.com/webosbrew/dev-manager-desktop/releases/download/v{version}/webOS.Dev.Manager_{version}_x64_en-US.msi',
		'https://github.com/webosbrew/dev-manager-desktop/releases/download/v{version}/webOS.Dev.Manager_{version}_x86_en-US.msi',
	],
});
