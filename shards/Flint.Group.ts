function flint(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'flint-lang',
			repo: 'flintc',
		},
		urls: [`https://github.com/flint-lang/flintc/releases/download/{github.rawTag}/${file}.exe`],
	});
}

export default {
	'Flint.Flintc': flint('flintc'),
	'Flint.Fls': flint('fls'),
};
