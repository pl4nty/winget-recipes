function winix(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Yortw',
			repo: 'winix',
		},
		urls: [`https://github.com/Yortw/winix/releases/download/v{version}/${file}-win-x64.zip`],
	});
}

export default {
	'Winix.Files': winix('files'),
	'Winix.Less': winix('less'),
	'Winix.Winix': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Yortw',
			repo: 'winix',
		},
		urls: ['https://github.com/Yortw/winix/releases/download/{github.rawTag}/winix-win-x64.zip'],
	}),
};
