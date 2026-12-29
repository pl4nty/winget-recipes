export default {
	'ahrm.sioyek': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ahrm',
			repo: 'sioyek',
		},
		urls: [
			'https://github.com/ahrm/sioyek/releases/download/v{version}/sioyek-release-windows.zip',
		],
	}),
	'ahrm.sioyek.Portable': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ahrm',
			repo: 'sioyek',
		},
		urls: [
			'https://github.com/ahrm/sioyek/releases/download/{github.rawTag}/sioyek-release-windows-portable.zip',
		],
	}),
};
