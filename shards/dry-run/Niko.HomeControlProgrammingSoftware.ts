export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.nikogroup.eu/nhc2/release/upgrades/configsw/latest.yml',
	},
});
