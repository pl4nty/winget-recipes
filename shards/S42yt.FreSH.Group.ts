function freSH(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'S42yt',
			repo: 'FreSH',
		},
		urls: [`https://github.com/S42yt/FreSH/releases/download/v{version}/FreSH${file}.exe`],
	});
}

export default {
	'S42yt.FreSH': freSH('-Setup'),
	'S42yt.FreSH.Portable': freSH(''),
};
