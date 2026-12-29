function vKey(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'phatMT97',
			repo: 'VKey',
		},
		urls: [`https://github.com/phatMT97/VKey/releases/download/v{version}/${file}-x64.zip`],
	});
}

export default {
	'PhatMT97.VKey': vKey('VKey'),
	'PhatMT97.VKey.Classic': vKey('VKeyClassic'),
};
