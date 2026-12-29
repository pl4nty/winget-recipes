export default {
	'IrfanSkiljan.IrfanView': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.irfanview.com/',
			regex: /Current version (\d+\.\d+)/i,
		},
		urls: [
			'https://download.fileforum.com/download/967963863-1/iview{version|.|}_setup.exe',
			'https://download.fileforum.com/download/967963863-1/iview{version|.|}_x64_setup.exe',
		],
	}),
	'IrfanSkiljan.IrfanView.PlugIns': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.irfanview.com/plugins.htm',
			regex: /current PlugIns version is:\s*(\d+\.\d+)/i,
		},
		urls: [
			'https://download.fileforum.com/download/1099412658-1/iview{version|.|}_plugins_setup.exe',
			'https://download.fileforum.com/download/1099412658-1/iview{version|.|}_plugins_x64_setup.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.irfanview.com/plugins.htm#UpdatedPlugins',
		},
	}),
};
