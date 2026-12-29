export default {
	'JessicaDeneEarley-Cha.CatFunExtension': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'chatasweetie',
			repo: 'CmdPalExtensions',
			method: 'api-sort',
			tagRegex: /^CmdPalCatFunExtension-v/,
		},
		urls: [
			'https://github.com/chatasweetie/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalCatFunExtension-Setup-{version}.exe',
		],
	}),
	'JessicaDeneEarley-Cha.CatPetExtension': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'chatasweetie',
			repo: 'CmdPalExtensions',
			tagRegex: /^CmdPalCatPetExtension-v/,
			method: 'api-sort',
		},
		urls: [
			'https://github.com/chatasweetie/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalCatPetExtension-Setup-{version}.exe',
		],
	}),
	'JessicaDeneEarley-Cha.RandomRiddleExtension': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'chatasweetie',
			repo: 'CmdPalExtensions',
			method: 'api-list',
			tagRegex: /^RandomRiddle-v/,
		},
		urls: [
			'https://github.com/chatasweetie/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalRandomRiddleExtension-Setup-{version}-x64.exe',
			'https://github.com/chatasweetie/CmdPalExtensions/releases/download/{github.rawTag}/CmdPalRandomRiddleExtension-Setup-{version}-arm64.exe',
		],
	}),
};
