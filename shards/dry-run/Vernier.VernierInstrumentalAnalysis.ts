export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://software-releases.graphicalanalysis.com/ia/win/release/release.yml',
	},
});
