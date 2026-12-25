export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://mathpix.com/win_app/version.json',
		path: 'version',
	},
	urls: ['https://download.mathpix.com/windows/mathpix_snipping_tool_setup.v{version}.exe'],
});
