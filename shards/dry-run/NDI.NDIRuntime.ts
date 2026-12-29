export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.ndi.tv/Tools/ndi_tools_win_current_version.json',
		path: 'version',
	},
	urls: ['https://downloads.ndi.tv/SDK/NDI_SDK/NDI%206%20Runtime.exe'],
});
