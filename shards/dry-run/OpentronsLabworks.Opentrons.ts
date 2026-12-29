export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://builds.opentrons.com/app/latest.yml',
	},
});
