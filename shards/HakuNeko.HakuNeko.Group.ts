export default {
	'HakuNeko.HakuNeko': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'manga-download',
			repo: 'hakuneko',
		},
		urls: [
			'https://github.com/manga-download/hakuneko/releases/download/{github.rawTag}/hakuneko-desktop_{version}_windows-setup_amd64.exe',
			'https://github.com/manga-download/hakuneko/releases/download/{github.rawTag}/hakuneko-desktop_{version}_windows-setup_i386.exe',
		],
	}),
	'HakuNeko.HakuNeko.Nightly': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'manga-download',
			repo: 'hakuneko',
			tagRegex: /^nightly\-/,
			method: 'api-list',
			kind: 'all',
			assetRegex:
				/^(?:hakuneko\-desktop_\d+\.\d+\.\d+_windows\-portable_amd64\.zip|hakuneko\-desktop_\d+\.\d+\.\d+_windows\-portable_i386\.zip|hakuneko\-desktop_\d+\.\d+\.\d+_windows\-setup_amd64\.exe|hakuneko\-desktop_\d+\.\d+\.\d+_windows\-setup_i386\.exe)$/i,
		},
	}),
};
