export default {
	'Wimysoft.WimyGit': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'zelon',
			repo: 'wimygit',
		},
		urls: [
			'https://github.com/zelon/wimygit/releases/download/{github.rawTag}/wimygit-windows-{github.rawTag}.zip',
		],
	}),
	'Wimysoft.WimyGit.Nightly': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'zelon',
			repo: 'wimygit',
			method: 'api-list',
			kind: 'all',
			tagRegex: /^nightly-v/,
		},
		urls: [
			'https://github.com/zelon/wimygit/releases/download/nightly-v{version}/wimygit-windows-nightly-v{version}.zip',
		],
	}),
};
