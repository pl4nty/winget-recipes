export default {
	'MisfitCode.MisfitModel3D': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://sourceforge.net/projects/misfitmodel3d/rss',
			regex: /files\/misfitmodel3d-stable\/mm3d-(\d+(?:\.\d+)+)\/mm3d-/i,
		},
		urls: [
			'https://sourceforge.net/projects/misfitmodel3d/files/misfitmodel3d-stable/mm3d-{version}/mm3d-{version|.|_}-win32-installer.exe/download',
		],
	}),
	'MisfitCode.MisfitModel3D.dev': defineShard({
		strategy: 'sourceforge',
		sourceforge: {
			method: 'rss',
			project: 'misfitmodel3d',
			file: 'mm3d-{version}/mm3d-',
		},
		urls: [
			'https://sourceforge.net/projects/misfitmodel3d/files/misfitmodel3d-devel/mm3d-{version}/mm3d-{version|.|_}-win32-installer.exe/download',
		],
	}),
};
