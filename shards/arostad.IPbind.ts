export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arostad',
		repo: 'IPbind',
	},
	urls: [
		'https://github.com/arostad/IPbind/releases/download/v{version}/IPbind-Installer-v{version}.exe',
	],
});
