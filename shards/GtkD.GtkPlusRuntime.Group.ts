export default {
	'GtkD.GtkPlusRuntime.x64': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://gtkd.org/download.html',
			regex: /https:\/\/gtkd\.org\/Downloads\/runtime\/gtk3\-runtime_(\d+(?:\.\d+)+)_64bit\.exe/i,
		},
		urls: ['https://gtkd.org/Downloads/runtime/gtk3-runtime_{version}_64bit.exe'],
	}),
	'GtkD.GtkPlusRuntime.x86': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://gtkd.org/download.html',
			regex: /https:\/\/gtkd\.org\/Downloads\/runtime\/gtk3\-runtime_(\d+(?:\.\d+)+)_32bit\.exe/i,
		},
		urls: [
			{
				url: 'https://gtkd.org/Downloads/runtime/gtk3-runtime_{version}_32bit.exe',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
};
