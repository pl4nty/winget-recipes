export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://software-releases.graphicalanalysis.com/sa/win/release/release.yml',
	},
});
