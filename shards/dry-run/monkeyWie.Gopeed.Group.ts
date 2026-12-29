export default {
	'monkeyWie.Gopeed': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'GopeedLab',
			repo: 'gopeed',
		},
		urls: [
			'https://github.com/GopeedLab/gopeed/releases/download/v{version}/Gopeed-v{version}-windows-amd64.zip',
			'https://github.com/GopeedLab/gopeed/releases/download/v{version}/Gopeed-v{version}-windows-arm64.zip',
		],
	}),
	'monkeyWie.Gopeed.Web': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'GopeedLab',
			repo: 'gopeed',
		},
		urls: [
			'https://github.com/GopeedLab/gopeed/releases/download/v{version}/gopeed-web-v{version}-windows-386.zip',
			'https://github.com/GopeedLab/gopeed/releases/download/v{version}/gopeed-web-v{version}-windows-amd64.zip',
			'https://github.com/GopeedLab/gopeed/releases/download/v{version}/gopeed-web-v{version}-windows-arm64.zip',
		],
	}),
};
