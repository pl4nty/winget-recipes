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
	'Winix.Man': winix('man'),
	'Winix.NetCat': winix('nc'),
	'Winix.Peep': winix('peep'),
	'Winix.Schedule': winix('schedule'),
	'Winix.Squeeze': winix('squeeze'),
	'Winix.TimeIt': winix('timeit'),
	'Winix.TreeX': winix('treex'),
	'Winix.Wargs': winix('wargs'),
	'Winix.When': winix('when'),
	'Winix.WhoHolds': winix('whoholds'),
};
