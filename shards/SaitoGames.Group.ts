function saitoGames(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [`http://www.saitogames.com/_download/${file}_setup.msi`],
		state: {
			source: 'response-header',
			url: `http://www.saitogames.com/_download/${file}_setup.msi`,
			header: 'last-modified',
		},
		replace: true,
	});
}

export default {
	'SaitoGames.BattlePainters': saitoGames('painters'),
	'SaitoGames.Hopmon': saitoGames('hopmon'),
	'SaitoGames.MageBros': saitoGames('magebros'),
	'SaitoGames.PetWings': saitoGames('petwings'),
	'SaitoGames.Troy2000': saitoGames('troy2000'),
};
