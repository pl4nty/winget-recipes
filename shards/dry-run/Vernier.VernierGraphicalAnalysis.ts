export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://software-releases.graphicalanalysis.com/ga/win/release/release.yml',
	},
});
