export default {
	'BurntSushi.xsv.GNU': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'BurntSushi',
			repo: 'xsv',
		},
		urls: [
			{
				url: 'https://github.com/BurntSushi/xsv/releases/download/{github.rawTag}/xsv-{version}-i686-pc-windows-gnu.zip',
				overrides: {
					Architecture: 'x86',
				},
			},
			{
				url: 'https://github.com/BurntSushi/xsv/releases/download/{github.rawTag}/xsv-{version}-x86_64-pc-windows-gnu.zip',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
	'BurntSushi.xsv.MSVC': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'BurntSushi',
			repo: 'xsv',
		},
		urls: [
			'https://github.com/BurntSushi/xsv/releases/download/{github.rawTag}/xsv-{version}-i686-pc-windows-msvc.zip',
			'https://github.com/BurntSushi/xsv/releases/download/{github.rawTag}/xsv-{version}-x86_64-pc-windows-msvc.zip',
		],
	}),
};
