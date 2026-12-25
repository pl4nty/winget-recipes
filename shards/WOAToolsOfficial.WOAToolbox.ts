export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://github.com/Misha803/WOA-Tools/releases/download/WOA-ToolBox/WOA-Toolbox-NEW.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/Misha803/WOA-Tools/releases/download/WOA-ToolBox/WOA-Toolbox-NEW.exe',
		header: 'etag',
	},
	replace: true,
});
