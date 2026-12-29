export default {
	'XGo.LLGo.MinGW': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'xgo-dev',
			repo: 'llgo',
		},
		urls: [
			'https://github.com/xgo-dev/llgo/releases/download/v{version}/llgo{version}.windows-amd64-mingw.zip',
			'https://github.com/xgo-dev/llgo/releases/download/v{version}/llgo{version}.windows-arm64-mingw.zip',
			'https://github.com/xgo-dev/llgo/releases/download/v{version}/llgo{version}.windows-386-mingw.zip',
		],
	}),
	'XGo.LLGo.MSVC': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'xgo-dev',
			repo: 'llgo',
		},
		urls: [
			'https://github.com/xgo-dev/llgo/releases/download/v{version}/llgo{version}.windows-amd64-msvc.zip',
			'https://github.com/xgo-dev/llgo/releases/download/v{version}/llgo{version}.windows-arm64-msvc.zip',
		],
	}),
};
