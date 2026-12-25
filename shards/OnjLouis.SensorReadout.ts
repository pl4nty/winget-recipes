export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OnjLouis',
		repo: 'accessible-sensor-readout',
	},
	urls: [
		'https://github.com/OnjLouis/accessible-sensor-readout/releases/download/v{version}/SensorReadout-{version}.zip',
	],
});
