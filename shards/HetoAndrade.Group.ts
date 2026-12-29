function hetoAndrade(name: string, file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'hetoandrade',
			repo: 'hetoandrade.github.io',
			method: 'api-sort',
			tagRegex: new RegExp(String.raw`^${name}-v`),
			perPage: 100,
		},
		urls: [
			`https://github.com/hetoandrade/hetoandrade.github.io/releases/download/{github.rawTag}/${file}_Setup_v{version}.exe`,
		],
	});
}

export default {
	'HetoAndrade.CopieECole': hetoAndrade('copieecole', 'CopieECole'),
	'HetoAndrade.NoteZap': hetoAndrade('notezap', 'NoteZap'),
	'HetoAndrade.PrintCerto': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'hetoandrade',
			repo: 'hetoandrade.github.io',
			tagRegex: /^printcerto\-v/,
		},
		urls: [
			'https://github.com/hetoandrade/hetoandrade.github.io/releases/download/{github.rawTag}/PrintCerto_Setup_v{version}.exe',
		],
	}),
	'HetoAndrade.VozDigitada': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'hetoandrade',
			repo: 'hetoandrade.github.io',
			method: 'api-list',
			tagRegex: /^v?ozdigitada-v/,
			perPage: 100,
		},
		urls: [
			'https://github.com/hetoandrade/hetoandrade.github.io/releases/download/{github.rawTag}/VozDigitada_Setup_v{version}.exe',
		],
	}),
};
