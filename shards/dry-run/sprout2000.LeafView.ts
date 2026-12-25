export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sprout2000',
		repo: 'leafview',
	},
	urls: [
		'https://github.com/sprout2000/leafview/releases/download/v{version}/LeafView-{version}-win32-x64-installer.exe',
	],
});
