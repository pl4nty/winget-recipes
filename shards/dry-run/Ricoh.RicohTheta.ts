export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://static.ricoh360.com/theta-resources/app/viewer/SphericalViewerUpdate/latest.yml',
	},
});
