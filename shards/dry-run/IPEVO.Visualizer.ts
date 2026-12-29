export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api-meb.ipevo.com/appUpdate/VisualizerWindows.json',
		path: 'version',
	},
	urls: [
		'https://ipevo-software.s3.us-east-1.amazonaws.com/Visualizer/Windows/X64/Visualizer_Desktop_{version}_x64.msi',
	],
});
