export default {
	'TareqImbasher.NetPad': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'tareqimbasher',
			repo: 'NetPad',
		},
		urls: [
			'https://github.com/tareqimbasher/NetPad/releases/download/v{version}/netpad-{version}-win-x64.exe',
		],
	}),
	'TareqImbasher.NetPad.vNext': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'tareqimbasher',
			repo: 'NetPad',
		},
		urls: [
			'https://github.com/tareqimbasher/NetPad/releases/download/v{version}/netpad_vnext-{version}-win-x64.exe',
			'https://github.com/tareqimbasher/NetPad/releases/download/v{version}/netpad_vnext-{version}-win-x64.msi',
		],
	}),
};
