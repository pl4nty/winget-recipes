export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'producer-dk',
		repo: 'PluginRack',
	},
	urls: [
		'https://github.com/producer-dk/PluginRack/releases/download/v{version}/dk-plug-in-rack-{version}-windows-setup.exe',
	],
});
